// lib/eligibility.js — the REAL rule engine for YojanaSathi.
// No AI. Each scheme has explicit rules; answers are checked against them.
//
// Answer shape (from /check):
// {
//   who: "self" | "family",
//   age: number,
//   gender: "female" | "male" | "other",
//   state: "gujarat" | "other",
//   occupation: "student"|"farmer"|"job"|"business"|"dailyWage"|"homemaker"|"senior"|"unemployed",
//   incomeBand: "inc1"|"inc2"|"inc3"|"inc4"|"inc5"|"dontKnow",
//   education: "below10"|"class10"|"class11_12"|"college"|"graduate",
//   currentClass: "9"|"10"|"11"|"12"|"passed12"|"below9"|"notStudying",
//   category: "general"|"obc"|"sc"|"st"|"ews"|"dontKnow",
//   land: boolean,
//   special: ["widow","disabled","pregnant","girlChild","streetVendor","artisan"]
// }
//
// Result per scheme: { status: "likely" | "check" | "not", reasonEn, reasonGu }
// - likely: every hard rule passes, nothing left to verify
// - check:  hard rules pass (or cannot be confirmed), but a document/proof
//           is needed first — or an answer was not given (income unknown)
// - not:    at least one hard rule fails — reason says which one, plainly

const EDUCATION_LEVEL = { below10: 0, class10: 1, class11_12: 2, college: 3, graduate: 4 };

const INCOME_MAX = {
  inc1: 100000,
  inc2: 250000,
  inc3: 600000,
  inc4: 800000,
  inc5: null, // above 8 lakh — treated as "above every limit" for lte rules
  dontKnow: null,
};

// Normalise raw checker answers into the values rules compare against.
export function normaliseAnswers(a = {}) {
  const incomeMax =
    a.incomeBand === "inc5"
      ? 999999999
      : a.incomeBand === "dontKnow" || !a.incomeBand
        ? null
        : INCOME_MAX[a.incomeBand];
  return {
    who: a.who || "self",
    age: typeof a.age === "number" ? a.age : null,
    gender: a.gender || null,
    state: a.state || null,
    occupation: a.occupation || null,
    incomeBand: a.incomeBand || null,
    incomeMin: { inc1: 0, inc2: 100001, inc3: 250001, inc4: 600001, inc5: 800001 }[a.incomeBand],
    incomeMax, // null = not given (unknown), 999999999 = above 8 lakh
    incomeUnknown: a.incomeBand === "dontKnow" || !a.incomeBand,
    education: a.education || null,
    educationLevel:
      a.education && EDUCATION_LEVEL[a.education] !== undefined
        ? EDUCATION_LEVEL[a.education]
        : null,
    currentClass: a.currentClass || null,
    category: a.category || null,
    land: typeof a.land === "boolean" ? a.land : null,
    special: Array.isArray(a.special) && a.special.length ? a.special : null,
  };
}

function getField(answers, field) {
  switch (field) {
    case "age":
      return answers.age;
    case "gender":
      return answers.gender;
    case "state":
      return answers.state;
    case "occupation":
      return answers.occupation;
    case "incomeMax":
      return answers.incomeMax;
    case "educationLevel":
      return answers.educationLevel;
    case "currentClass":
      return answers.currentClass;
    case "category":
      return answers.category;
    case "land":
      return answers.land;
    case "special":
      return answers.special;
    default:
      return undefined;
  }
}

// Evaluate one rule. Returns true | false | "unknown".
// "unknown" happens when the answer needed to judge the rule was not given
// (income not known, age not given) — never guess.
function evalRule(rule, answers) {
  if (!rule) return true;
  if (rule.allOf) {
    const results = rule.allOf.map((r) => evalRule(r, answers));
    if (results.includes(false)) return false;
    if (results.includes("unknown")) return "unknown";
    return true;
  }
  if (rule.anyOf) {
    const results = rule.anyOf.map((r) => evalRule(r, answers));
    if (results.includes(true)) return true;
    if (results.includes("unknown")) return "unknown";
    return false;
  }
  const value = getField(answers, rule.field);
  if (value === null || value === undefined) return "unknown";
  // Income rules need a known income; "above 8 lakh" is a real number, not unknown.
  if (rule.field === "incomeMax" && answers.incomeUnknown) return "unknown";
  if (rule.field === "incomeMax" && rule.operator === "lte" &&
      answers.incomeMin <= rule.value && value > rule.value) return "unknown";
  if (value === "dontKnow") return "unknown";
  switch (rule.operator) {
    case "equals":
      return value === rule.value;
    case "notEquals":
      return value !== rule.value;
    case "in":
      return Array.isArray(rule.value) ? rule.value.includes(value) : false;
    case "notIn":
      return Array.isArray(rule.value) ? !rule.value.includes(value) : false;
    case "lt":
      return value < rule.value;
    case "lte":
      return value <= rule.value;
    case "gt":
      return value > rule.value;
    case "gte":
      return value >= rule.value;
    case "includes":
      return Array.isArray(value) ? value.includes(rule.value) : false;
    default:
      return "unknown";
  }
}

function ruleReason(rule, lang) {
  if (!rule) return { en: "", gu: "" };
  if (rule.reasonEn || rule.reasonGu) {
    return { en: rule.reasonEn || "", gu: rule.reasonGu || "" };
  }
  if (rule.allOf) {
    for (const r of rule.allOf) {
      const res = evalRule(r, { age: null });
      void res;
    }
    return { en: "", gu: "" };
  }
  return { en: "", gu: "" };
}

// Check one scheme against normalised answers.
export function checkScheme(scheme, rawAnswers) {
  const answers = normaliseAnswers(rawAnswers);
  const rules = scheme.rules || [];
  let firstFailed = null;
  let unknownCount = 0;

  for (const rule of rules) {
    const result = evalRule(rule, answers);
    if (result === false && !firstFailed) firstFailed = rule;
    if (result === "unknown") unknownCount += 1;
  }

  if (firstFailed) {
    const reason = firstFailed.reasonEn
      ? { en: firstFailed.reasonEn, gu: firstFailed.reasonGu || firstFailed.reasonEn }
      : { en: "Does not meet the eligibility rule for this scheme.", gu: "આ યોજનાની પાત્રતાની શરત પૂરી થતી નથી." };
    return { id: scheme.id, status: "not", reasonEn: reason.en, reasonGu: reason.gu };
  }

  if (unknownCount > 0) {
    return {
      id: scheme.id,
      status: "check",
      reasonEn:
        "The answers do not establish this condition. Check the exact threshold or required evidence with the official source.",
      reasonGu:
        "આ જવાબોથી શરતની ખાતરી થઈ શકતી નથી. ચોક્કસ મર્યાદા અથવા પુરાવો સત્તાવાર સ્ત્રોતમાં તપાસો.",
    };
  }

  if (scheme.requiresVerification) {
    return {
      id: scheme.id,
      status: "check",
      reasonEn: scheme.checkNoteEn || "Needs a document or proof to confirm — check the official website.",
      reasonGu: scheme.checkNoteGu || "ખાતરી માટે દસ્તાવેજ કે પુરાવો જોઈશે — સત્તાવાર વેબસાઇટ ચકાસો.",
    };
  }

  return {
    id: scheme.id,
    status: "likely",
    reasonEn: scheme.whyEn || "",
    reasonGu: scheme.whyGu || "",
  };
}

// Check all schemes. Returns { likely: [], check: [], not: [] } with scheme objects attached.
export function checkAllSchemes(schemes, rawAnswers) {
  const likely = [];
  const check = [];
  const not = [];
  for (const scheme of schemes) {
    const result = checkScheme(scheme, rawAnswers);
    const entry = { scheme, ...result };
    if (result.status === "likely") likely.push(entry);
    else if (result.status === "check") check.push(entry);
    else not.push(entry);
  }
  return { likely, check, not };
}

export { ruleReason };

export function explainRules(scheme, raw) {
  const answers = normaliseAnswers(raw);
  function fields(rule) {
    return rule.field ? [rule.field] : (rule.anyOf || rule.allOf || []).flatMap(fields);
  }
  return scheme.rules.map(rule => ({
    rule,
    result: evalRule(rule, answers),
    fields: [...new Set(fields(rule))],
  }));
}

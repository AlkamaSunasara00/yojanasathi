"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import ProgressSteps from "../../components/ProgressSteps";
import OptionCard from "../../components/OptionCard";
import DisclaimerStrip from "../../components/DisclaimerStrip";

const STEP_LABELS = {
  en: ["You", "Where", "Money & Study", "Category & Land", "Special"],
  gu: ["તમે", "ક્યાં", "આવક અને અભ્યાસ", "વર્ગ અને જમીન", "ખાસ"],
};

const ANSWERS_KEY = "yojanasathi-answers-v1";

const DRAFT_KEY = "yojanasathi-check-draft-v1";
const EMPTY_ANSWERS = {
    who: "",
    age: "",
    gender: "",
    state: "",
    occupation: "",
    incomeBand: "",
    education: "",
    currentClass: "",
    category: "",
    land: null,
    special: [],
  };

export default function CheckPage() {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(EMPTY_ANSWERS);
  const [editing, setEditing] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const edit = new URLSearchParams(window.location.search).get("edit");
      if (/^[0-4]$/.test(edit || "")) {
        const previous = JSON.parse(sessionStorage.getItem(ANSWERS_KEY));
        if (previous && Array.isArray(previous.special)) {
          setEditing(true);
          setAnswers({ ...EMPTY_ANSWERS, ...previous, age: String(previous.age) });
          setStep(Number(edit));
          setReady(true);
          return;
        }
      }
      const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
      if (draft && Number.isInteger(draft.step) && draft.step >= 0 && draft.step < 5 &&
          Object.entries(EMPTY_ANSWERS).every(([key, initial]) =>
            Array.isArray(initial) ? Array.isArray(draft.answers?.[key]) && draft.answers[key].every(v => typeof v === "string")
              : initial === null ? draft.answers?.land === null || typeof draft.answers?.land === "boolean"
              : typeof draft.answers?.[key] === "string")) {
        setAnswers(draft.answers);
        setStep(draft.step);
      }
    } catch { /* Storage is optional. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || editing) return;
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ step, answers })); }
    catch { /* The checker also works without a draft. */ }
  }, [ready, editing, step, answers]);
  const [error, setError] = useState("");

  const labels = STEP_LABELS[lang] || STEP_LABELS.en;
  const steps = useMemo(() => labels.map((label) => ({ label })), [labels]);

  const set = (field, value) => {
    setAnswers((a) => ({ ...a, [field]: value }));
    setError("");
  };

  const toggleSpecial = (value) => {
    setAnswers((a) => {
      const has = a.special.includes(value);
      let next = has ? a.special.filter((x) => x !== value) : [...a.special, value];
      if (value === "none") next = has ? [] : ["none"];
      else next = next.filter((x) => x !== "none");
      return { ...a, special: next };
    });
    setError("");
  };

  const stepValid = (index = step) => {
    if (index === 0) {
      const n = Number(answers.age);
      return answers.who && answers.age !== "" && n >= 0 && n <= 120 && answers.gender;
    }
    if (index === 1) return answers.state && answers.occupation;
    if (index === 2) {
      if (!answers.incomeBand || !answers.education) return false;
      if (needsCurrentClass && !answers.currentClass) return false;
      return true;
    }
    if (index === 3) return answers.category && answers.land !== null;
    return answers.special.length > 0;
  };

  const onNext = () => {
    if (!stepValid()) {
      setError(t("required"));
      return;
    }
    if (editing || step === steps.length - 1) {
      const missing = steps.findIndex((_, index) => !stepValid(index));
      if (missing !== -1) {
        setStep(missing);
        setError(t("required"));
        return;
      }
      // The rule engine needs age as a number and land as a boolean.
      const toSave = { ...answers, age: Number(answers.age) };
      try {
        const previous = sessionStorage.getItem(ANSWERS_KEY);
        if (previous) sessionStorage.setItem("yojanasathi-previous-answers", previous);
        sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(toSave));
        if (!editing) window.sessionStorage.removeItem(DRAFT_KEY);
      } catch (e) {
        // storage unavailable — results page will ask to retake
      }
      router.push("/results");
      return;
    }
    setStep((s) => s + 1);
    window.scrollTo({ top: 0 });
  };

  const ageNum = answers.age === "" ? null : Number(answers.age);

  // Current class matters for school schemes (Namo Lakshmi / Namo Saraswati):
  // a student, or anyone whose highest study is school-level, must say
  // which class they are in now — "Passed Class 12" is the trap answer.
  const needsCurrentClass =
    answers.occupation === "student" ||
    ["below10", "class10", "class11_12"].includes(answers.education);

  return (
    <div className="max-w-shell mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink">{t("checkTitle")}</h1>
      <p className="text-lg text-ink-soft mt-2">{t("checkSub")}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
      <aside className="lg:sticky lg:top-24 bg-indigo-deep p-5 text-white">
        <ProgressSteps current={step} steps={steps} />
      </aside>
      <div className="min-w-0">
      <div key={step} className="check-step space-y-8 border-t-4 border-indigo bg-paper p-4 sm:p-6 md:p-8">
        {step === 0 && (
          <>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qWho")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionCard label={t("qWhoSelf")} selected={answers.who === "self"} onClick={() => set("who", "self")} />
                <OptionCard label={t("qWhoFamily")} selected={answers.who === "family"} onClick={() => set("who", "family")} />
              </div>
            </fieldset>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qAge")}</legend>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                max="120"
                value={answers.age}
                onChange={(e) => set("age", e.target.value)}
                placeholder="25"
                aria-label={t("qAge")}
                className="w-full min-h-[56px] rounded-xl border border-line bg-card px-4 text-base text-ink placeholder:text-ink-soft focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/20"
              />
              {ageNum !== null && (ageNum < 0 || ageNum > 120) ? (
                <p className="text-base text-brick mt-2">
                  {lang === "gu" ? "કૃપા કરી સાચી ઉંમર લખો (0–120)." : "Please enter a valid age (0–120)."}
                </p>
              ) : null}
            </fieldset>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qGender")}</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                <OptionCard label={t("genderFemale")} selected={answers.gender === "female"} onClick={() => set("gender", "female")} />
                <OptionCard label={t("genderMale")} selected={answers.gender === "male"} onClick={() => set("gender", "male")} />
                <OptionCard label={t("genderOther")} selected={answers.gender === "other"} onClick={() => set("gender", "other")} />
              </div>
            </fieldset>
          </>
        )}

        {step === 1 && (
          <>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qState")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionCard label={t("stateGujarat")} selected={answers.state === "gujarat"} onClick={() => set("state", "gujarat")} />
                <OptionCard label={t("stateOther")} selected={answers.state === "other"} onClick={() => set("state", "other")} />
              </div>
            </fieldset>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qOccupation")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["student", t("occStudent")],
                  ["farmer", t("occFarmer")],
                  ["job", t("occJob")],
                  ["business", t("occBusiness")],
                  ["dailyWage", t("occDailyWage")],
                  ["homemaker", t("occHomemaker")],
                  ["senior", t("occSenior")],
                  ["unemployed", t("occUnemployed")],
                ].map(([value, label]) => (
                  <OptionCard key={value} label={label} selected={answers.occupation === value} onClick={() => set("occupation", value)} />
                ))}
              </div>
            </fieldset>
          </>
        )}

        {step === 2 && (
          <>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qIncome")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["inc1", t("inc1")],
                  ["inc2", t("inc2")],
                  ["inc3", t("inc3")],
                  ["inc4", t("inc4")],
                  ["inc5", t("inc5")],
                  ["dontKnow", t("incDontKnow")],
                ].map(([value, label]) => (
                  <OptionCard key={value} label={label} selected={answers.incomeBand === value} onClick={() => set("incomeBand", value)} />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qEducation")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["below10", t("eduBelow10")],
                  ["class10", t("eduClass10")],
                  ["class11_12", t("eduClass11_12")],
                  ["college", t("eduCollege")],
                  ["graduate", t("eduGraduate")],
                ].map(([value, label]) => (
                  <OptionCard key={value} label={label} selected={answers.education === value} onClick={() => set("education", value)} />
                ))}
              </div>
            </fieldset>
            {needsCurrentClass && (
              <fieldset>
                <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qCurrentClass")}</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["9", t("cls9")],
                    ["10", t("cls10")],
                    ["11", t("cls11")],
                    ["12", t("cls12")],
                    ["passed12", t("clsPassed12")],
                    ["below9", t("clsBelow9")],
                    ["notStudying", t("clsNotStudying")],
                  ].map(([value, label]) => (
                    <OptionCard key={value} label={label} selected={answers.currentClass === value} onClick={() => set("currentClass", value)} />
                  ))}
                </div>
              </fieldset>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qCategory")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["general", t("catGeneral")],
                  ["obc", t("catObc")],
                  ["sc", t("catSc")],
                  ["st", t("catSt")],
                  ["ews", t("catEws")],
                  ["dontKnow", t("catDontKnow")],
                ].map(([value, label]) => (
                  <OptionCard key={value} label={label} selected={answers.category === value} onClick={() => set("category", value)} />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qLand")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionCard label={t("yes")} selected={answers.land === true} onClick={() => set("land", true)} />
                <OptionCard label={t("no")} selected={answers.land === false} onClick={() => set("land", false)} />
              </div>
            </fieldset>
          </>
        )}

        {step === 4 && (
          <fieldset>
            <legend className="font-display font-semibold text-xl text-ink mb-3">{t("qSpecial")}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["widow", t("spWidow")],
                ["disabled", t("spDisabled")],
                ["pregnant", t("spPregnant")],
                ["girlChild", t("spGirlChild")],
                ["streetVendor", t("spStreetVendor")],
                ["artisan", t("spArtisan")],
                ["none", t("spNone")],
              ].map(([value, label]) => (
                <OptionCard
                  key={value}
                  label={label}
                  selected={answers.special.includes(value)}
                  onClick={() => toggleSpecial(value)}
                />
              ))}
            </div>
          </fieldset>
        )}
      </div>

      {error ? <p role="alert" className="text-base text-brick mt-6">{error}</p> : null}

      <div className="flex items-center justify-between gap-3 mt-8 max-w-2xl">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-lg border border-line bg-card text-base font-semibold text-ink disabled:opacity-40"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          {t("back")}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg bg-leaf text-card text-base font-semibold hover:bg-leaf-dark transition-colors duration-150"
        >
          {editing || step === steps.length - 1 ? t("seeMySchemes") : t("next")}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-10 max-w-2xl">
        <DisclaimerStrip />
      </div></div>
      </div>
    </div>
  );
}

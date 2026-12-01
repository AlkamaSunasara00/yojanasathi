const labels = {
  "student": "occStudent",
  "farmer": "occFarmer",
  "job": "occJob",
  "business": "occBusiness",
  "dailyWage": "occDailyWage",
  "homemaker": "occHomemaker",
  "senior": "occSenior",
  "unemployed": "occUnemployed",
  "inc1": "inc1",
  "inc2": "inc2",
  "inc3": "inc3",
  "inc4": "inc4",
  "inc5": "inc5",
  "dontKnow": "incDontKnow",
  "below10": "eduBelow10",
  "class10": "eduClass10",
  "class11_12": "eduClass11_12",
  "college": "eduCollege",
  "graduate": "eduGraduate",
  "9": "cls9",
  "10": "cls10",
  "11": "cls11",
  "12": "cls12",
  "passed12": "clsPassed12",
  "below9": "clsBelow9",
  "notStudying": "clsNotStudying",
  "general": "catGeneral",
  "obc": "catObc",
  "sc": "catSc",
  "st": "catSt",
  "ews": "catEws",
  "widow": "spWidow",
  "disabled": "spDisabled",
  "pregnant": "spPregnant",
  "girlChild": "spGirlChild",
  "streetVendor": "spStreetVendor",
  "artisan": "spArtisan",
  "none": "spNone",
  "gujarat": "stateGujarat",
  "other": "genderOther",
  "male": "genderMale",
  "female": "genderFemale"
};

export function displayAnswer(field, answers, t) {
  const key = { incomeMax: "incomeBand", educationLevel: "education" }[field] || field;
  const value = answers[key];
  if (value == null || value === "") return "—";
  if (key === "age") return String(value);
  if (key === "land") return t(value ? "yes" : "no");
  if (key === "state" && value === "other") return t("stateOther");
  if (key === "category" && value === "dontKnow") return t("catDontKnow");
  if (Array.isArray(value)) return value.map(item => t(labels[item] || item)).join(", ");
  return labels[value] ? t(labels[value]) : String(value);
}

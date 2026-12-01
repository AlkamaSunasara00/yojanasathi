// lib/schemes.js — the ONLY file that reads the scheme data.
// Phase 1: reads local data/schemes.json.
// Phase 2: same helper names and return shapes, backed by Prisma
// through API routes / server code instead of the JSON import.
import schemes from "../data/schemes.json";

export function getAllSchemes() {
  return schemes;
}

export function getSchemeById(id) {
  return schemes.find((s) => s.id === id) || null;
}

export function getSchemesByCategory(category) {
  return schemes.filter((s) => s.category === category);
}

export function getPopularSchemes() {
  return schemes.filter((s) => s.popular);
}

export const guidedSearches = [
  { en: "College fees", gu: "કોલેજ ફી", terms: ["tuition","education loan","scholarship","શિષ્યવૃત્તિ"], ids: ["mysy","post-matric-scholarship","pm-vidyalaxmi"] },
  { en: "Farm loan", gu: "ખેતી માટે લોન", terms: ["crop loan","agricultural credit","ખેતી લોન"], ids: ["kisan-credit-card"] },
  { en: "Pension for parents", gu: "માતા પિતા માટે પેન્શન", terms: ["old age pension","વૃદ્ધ પેન્શન"], ids: ["ignoaps","atal-pension","pm-shram-yogi"] },
  { en: "Cooking gas", gu: "ગેસ જોડાણ", terms: ["lpg","રસોઈ ગેસ"], ids: ["pm-ujjwala"] },
  { en: "Housing help", gu: "ઘર માટે સહાય", terms: ["home support","આવાસ"], ids: ["pm-awas-urban","pm-awas-gramin"] },
];

export function searchSchemes(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return schemes;
  const guide = guidedSearches.find(g => [g.en,g.gu,...g.terms].some(term => term.toLowerCase() === q));
  return schemes.filter((s) => {
    if (guide?.ids.includes(s.id)) return true;
    const hay = [s.nameEn, s.nameGu, s.id, s.code, s.category, s.benefitTextEn, s.benefitTextGu]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

export const CATEGORY_ORDER = ["students", "farmers", "women", "health", "business"];

export function sortSchemes(list) {
  return [...list].sort((a, b) => {
    const ca = CATEGORY_ORDER.indexOf(a.category);
    const cb = CATEGORY_ORDER.indexOf(b.category);
    if (ca !== cb) return ca - cb;
    return 0; // keep data order inside a category (stable sort)
  });
}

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

export function searchSchemes(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return schemes;
  return schemes.filter((s) => {
    const hay = [s.nameEn, s.nameGu, s.category, s.benefitTextEn, s.benefitTextGu]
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

// lib/saved.js — Saved schemes in localStorage. No account, no server.
const KEY = "yojanasathi-saved-v1";

export function getSavedIds() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function isSaved(id) {
  return getSavedIds().includes(id);
}

export function toggleSaved(id) {
  const ids = getSavedIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch (e) {
    // storage unavailable — ignore
  }
  return next.includes(id);
}

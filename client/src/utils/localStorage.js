export function saveToLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
export function loadFromLocal(key, defaultValue = null) {
  const raw = localStorage.getItem(key);
  if (!raw) return defaultValue;
  try { return JSON.parse(raw); } catch { return defaultValue; }
}
export function removeLocal(key) { localStorage.removeItem(key); }
export function loadStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function clearEduPathStorage() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith('edupath_'))
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore storage clear errors
  }
}

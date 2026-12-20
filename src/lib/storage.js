/* غلاف صغير على localStorage: بيحمي التطبيق لو التخزين مقفول
   (تصفح خاص) أو لو القيمة المحفوظة تالفة. */
export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

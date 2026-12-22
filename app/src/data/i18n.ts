export type Lang = "ar" | "en";

export function currentLang(): Lang {
  const p = new URLSearchParams(window.location.search).get("lang");
  if (p === "en" || p === "ar") return p;
  try {
    const saved = localStorage.getItem("to-lang");
    if (saved === "en" || saved === "ar") return saved;
  } catch {
    // ignore private-mode storage errors
  }
  return "ar";
}

export const LANG: Lang = currentLang();
export const isEn = LANG === "en";

export function t(ar: string, en: string) {
  return isEn ? en : ar;
}

export function switchLang(next: Lang) {
  try {
    localStorage.setItem("to-lang", next);
  } catch {
    // ignore
  }
  const u = new URL(window.location.href);
  u.searchParams.set("lang", next);
  window.location.href = u.toString();
}

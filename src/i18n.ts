import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./locales/ar.json";
import en from "./locales/en.json";
import type { Lang } from "./config/site";
import { toLang } from "./lib/language";

export const LANGUAGE_STORAGE_KEY = "nr-lang";

function readStoredLanguage(): Lang | null {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === "en" || stored === "ar") return stored;
  } catch {
    return null;
  }
  return null;
}

export function detectLanguage(): Lang {
  const stored = readStoredLanguage();
  if (stored) return stored;
  if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("ar")) {
    return "ar";
  }
  return "en";
}

export function applyDocumentLanguage(language: string): void {
  const lang = toLang(language);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

export function setLanguage(lang: Lang): void {
  void i18n.changeLanguage(lang);
  applyDocumentLanguage(lang);
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Storage can throw in private mode. The in-memory language still changes.
  }
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: detectLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

applyDocumentLanguage(i18n.language);

export default i18n;

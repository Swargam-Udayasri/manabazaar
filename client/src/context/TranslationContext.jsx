import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "../i18n/locales/en.json";
import hi from "../i18n/locales/hi.json";
import te from "../i18n/locales/te.json";

const STORAGE_KEY = "manabazaar_language";

const translations = { en, te, hi };
const TranslationContext = createContext(null);

function getNestedValue(object, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], object);
}

export function TranslationProvider({ children }) {
  const [language, setLanguageState] = useState(() => localStorage.getItem(STORAGE_KEY) || "en");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = useMemo(() => {
    const t = (key, fallback = key) => {
      const localized = getNestedValue(translations[language], key);
      const english = getNestedValue(translations.en, key);
      return localized ?? english ?? fallback;
    };

    return {
      language,
      setLanguage(nextLanguage) {
        setLanguageState(translations[nextLanguage] ? nextLanguage : "en");
      },
      t,
      availableLanguages: [
        { code: "en", label: "English", native: "English" },
        { code: "te", label: "Telugu", native: "తెలుగు" },
        { code: "hi", label: "Hindi", native: "हिन्दी" }
      ]
    };
  }, [language]);

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within TranslationProvider");
  }
  return context;
}

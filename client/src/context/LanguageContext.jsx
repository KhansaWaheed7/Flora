/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "../i18n/i18n";

const STORAGE_KEY = "flora.language";
const LanguageContext = createContext(null);

function normalizeLanguage(value) {
  return value === "ur" || value === "urdu" ? "ur" : "en";
}

function getInitialLanguage() {
  try {
    return normalizeLanguage(localStorage.getItem(STORAGE_KEY) || localStorage.getItem("language"));
  } catch { return "en"; }
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const setLanguage = useCallback((nextLanguage) => {
    const normalized = normalizeLanguage(nextLanguage);
    setLanguageState(normalized);
    // i18next handles language state and notifies React subscribers.
    void i18n.changeLanguage(normalized);
    try {
      localStorage.setItem(STORAGE_KEY, normalized);
      localStorage.setItem("language", normalized);
    } catch (error) {
      console.warn("Unable to persist Flora language preference:", error);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language === "ur" ? "ur" : "en";
    root.dir = language === "ur" ? "rtl" : "ltr";
    root.dataset.language = language;
    document.body.classList.toggle("flora-urdu", language === "ur");
    window.dispatchEvent(new CustomEvent("flora:language-change", { detail: { language } }));
  }, [language]);

  const t = useCallback((key, fallback) => {
    const result = i18n.t(String(key), { lng: language, defaultValue: fallback || String(key) });
    return typeof result === "string" ? result : (fallback || String(key));
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t, direction: language === "ur" ? "rtl" : "ltr" }), [language, setLanguage, t]);

  return (
    <I18nextProvider i18n={i18n}>
      <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
    </I18nextProvider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

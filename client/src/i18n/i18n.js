import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { translations } from "./translations";
import { visibleTextUrdu } from "./visibleText";

// Flatten the existing structured translations for i18next while retaining
// exact-phrase keys used by the current Flora UI.
function flatten(value, prefix = "", output = {}) {
  Object.entries(value || {}).forEach(([key, item]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (item && typeof item === "object" && !Array.isArray(item)) flatten(item, path, output);
    else if (typeof item === "string") output[path] = item;
  });
  return output;
}

const english = flatten(translations.en);
const urdu = { ...flatten(translations.ur), ...visibleTextUrdu };
// Exact visible-copy keys are also available in English so switching back is lossless.
Object.keys(visibleTextUrdu).forEach((key) => { if (!(key in english)) english[key] = key; });

const savedLanguage = (() => {
  try {
    const value = localStorage.getItem("flora.language") || localStorage.getItem("language");
    return value === "ur" || value === "urdu" ? "ur" : "en";
  } catch { return "en"; }
})();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: english },
    ur: { translation: urdu },
  },
  lng: savedLanguage,
  fallbackLng: "en",
  supportedLngs: ["en", "ur"],
  load: "languageOnly",
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
  returnNull: false,
  returnEmptyString: false,
  react: { useSuspense: false },
});

export default i18n;

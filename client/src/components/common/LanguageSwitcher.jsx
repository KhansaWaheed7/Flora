import { Languages } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function LanguageSwitcher({ compact = false, className = "" }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className={`inline-flex items-center gap-2 ${className}`}>
      <Languages className="h-4 w-4 shrink-0 text-[#F33B7D]" aria-hidden="true" />
      {!compact && <span className="text-xs font-medium text-[#51434A]">{t("common.language")}</span>}
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label={t("common.language")}
        className="min-w-[86px] cursor-pointer rounded-lg border border-[#EBCBD7] bg-white px-2 py-1.5 text-xs font-semibold text-[#51434A] outline-none focus:border-[#F33B7D] focus:ring-2 focus:ring-[#F33B7D]/15"
      >
        <option value="en">{t("common.english", "English")}</option>
        <option value="ur">{t("common.urdu", "اردو")}</option>
      </select>
    </label>
  );
}

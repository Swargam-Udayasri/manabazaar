import { useTranslation } from "../../context/TranslationContext";

export function LanguageSwitcher({ className = "", label = true }) {
  const { language, setLanguage, availableLanguages, t } = useTranslation();

  return (
    <div className={className}>
      {label ? <label className="mb-2 block text-sm font-semibold text-slate-700">{t("common.changeLanguage")}</label> : null}
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-ink outline-none"
      >
        {availableLanguages.map((item) => (
          <option key={item.code} value={item.code}>
            {item.native}
          </option>
        ))}
      </select>
    </div>
  );
}

import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";
import type { Lang } from "../i18n/types";

const LANGS: { code: Lang; label: string; name: string; htmlLang: string }[] = [
  { code: "pt", label: "PT", name: "Português", htmlLang: "pt-BR" },
  { code: "en", label: "EN", name: "English", htmlLang: "en" },
];

export default function LanguageToggle() {
  const { lang, setLang, t: tr } = useLanguage();

  return (
    <div role="group" aria-label={tr(t.language.label)} className="language-toggle">
      {LANGS.map(({ code, label, name, htmlLang }) => (
        <button
          key={code}
          type="button"
          lang={htmlLang}
          aria-label={name}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

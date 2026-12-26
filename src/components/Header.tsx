import { sections } from "../data/sections";
import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";
import DownloadCVButton from "./DownloadCVButton";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const { t: tr } = useLanguage();

  return (
    <header id="site-header">
      <h1 id="site-name">Dryelle Ebelin</h1>
      <p id="site-role">
        {tr(t.hero.role)}
        <span>{tr(t.hero.tagline)}</span>
      </p>
      <div className="header-bar">
        <nav id="site-nav" aria-label={tr(t.nav.ariaLabel)}>
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`}>
              {tr(label)}
            </a>
          ))}
        </nav>
        <LanguageToggle />
        <DownloadCVButton />
      </div>
    </header>
  );
}

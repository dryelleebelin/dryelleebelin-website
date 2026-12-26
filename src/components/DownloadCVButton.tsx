import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";

const CV_URL = "/CurriculoDryelleEbelin.pdf";

export default function DownloadCVButton() {
  const { t: tr } = useLanguage();

  return (
    <a
      href={CV_URL}
      download="CurriculoDryelleEbelin.pdf"
      aria-label={tr(t.cv.ariaLabel)}
      className="cv-button"
    >
      {tr(t.cv.download)}
    </a>
  );
}

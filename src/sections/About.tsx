import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";

export default function About() {
  const { t: tr } = useLanguage();

  return (
    <section id="about" className="block" data-scene="site" aria-labelledby="about-heading">
      <h2 id="about-heading">{tr(t.about.heading)}</h2>
      <p className="lead">{tr(t.about.lead)}</p>
      {tr(t.about.paragraphs).map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
  );
}

import TechLogos from "../components/TechLogos";
import { skills } from "../data/skills";
import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";

export default function Skills() {
  const { t: tr } = useLanguage();

  return (
    <section id="techs" aria-labelledby="techs-heading">
      <h2 id="techs-heading">{tr(t.headings.techs)}</h2>
      {skills.map((group, i) => (
        <div key={group.id} className="skill" data-scene="site" data-skill={i}>
          <h3>{tr(group.title)}</h3>
          <p>{tr(group.description)}</p>
          <TechLogos techs={group.techs} others={tr(group.others)} />
        </div>
      ))}
    </section>
  );
}

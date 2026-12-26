import LinkList from "../components/LinkList";
import { experiences } from "../data/experiences";
import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";

export default function Experiences() {
  const { t: tr } = useLanguage();

  return (
    <section id="experiences" aria-labelledby="experiences-heading">
      <h2 id="experiences-heading">{tr(t.headings.experiences)}</h2>
      {experiences.map((job) => (
        <article key={job.id} data-scene={job.id}>
          <header>
            <h3>{job.company}</h3>
            {job.product && <p className="product">{tr(job.product)}</p>}
            <p className="role">{tr(job.role)}</p>
            <p>{tr(job.period)}</p>
          </header>
          <p className="summary">{tr(job.summary)}</p>
          <ul className="highlights">
            {job.highlights.map(({ title, text }) => (
              <li key={title.pt}>
                <strong>{tr(title)}</strong>
                {tr(text)}
              </li>
            ))}
          </ul>
          <p className="techs">
            <span>{tr(t.labels.techs)}</span>
            {tr(job.techs)}
          </p>
          <LinkList links={job.links.map(({ label, url }) => ({ label: tr(label), url }))} />
        </article>
      ))}
    </section>
  );
}

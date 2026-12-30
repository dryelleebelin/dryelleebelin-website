import LinkList from "../components/LinkList";
import { products, projects } from "../data/projects";
import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";

export default function Projects() {
  const { t: tr } = useLanguage();

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">{tr(t.headings.projects)}</h2>
      {projects.map((project) => (
        <article key={project.scene} data-scene={project.scene}>
          <header>
            <h3>{tr(project.title)}</h3>
            <p>{tr(project.kind)}</p>
          </header>
          <p className="summary">{tr(project.description)}</p>
          {project.highlights && (
            <ul className="highlights">
              {project.highlights.map(({ title, text }) => (
                <li key={title.pt}>
                  <strong>{tr(title)}</strong>
                  {tr(text)}
                </li>
              ))}
            </ul>
          )}
          <p className="techs">
            <span>{tr(t.labels.techs)}</span>
            {tr(project.techs)}
          </p>
          <LinkList
            links={[
              { label: tr(t.labels.openProject), url: project.liveUrl },
              { label: tr(t.labels.repository), url: project.repoUrl },
            ]}
          />
        </article>
      ))}
      <div className="products">
        <h3>{tr(t.headings.products)}</h3>
        <ul>
          {products.map(({ name, detail, url, scene }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer" data-peek={scene}>
                {name}
                <span>{tr(detail)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

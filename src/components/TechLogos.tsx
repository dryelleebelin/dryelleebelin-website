import { techLogos } from "../data/techLogos";
import { useLanguage } from "../i18n/useLanguage";

type Props = { techs: string[]; others: string[] };

export default function TechLogos({ techs, others }: Props) {
  const { lang } = useLanguage();
  // en-GB não usa vírgula antes do "and"
  const list = new Intl.ListFormat(lang === "pt" ? "pt-BR" : "en-GB");

  return (
    <>
      <ul className="tech-logos">
        {techs.map((name) => {
          const { src, invert } = techLogos[name];
          return (
            <li key={name}>
              <img src={src} alt="" width={23} height={23} className={invert ? "is-inverted" : undefined} />
              {name}
            </li>
          );
        })}
      </ul>
      {others.length > 0 && <p className="tech-others">{list.format(others)}</p>}
    </>
  );
}

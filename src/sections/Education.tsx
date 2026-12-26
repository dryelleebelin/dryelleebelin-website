import type { CSSProperties } from "react";
import { degree, languages, timeline } from "../data/education";
import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";
import type { YearMonth } from "../types/education";

const FIRST: YearMonth = [2022, 10];
const YEARS = [2023, 2024, 2025, 2026, 2027, 2028];

const monthsFrom = ([year, month]: YearMonth) => (year - FIRST[0]) * 12 + month - FIRST[1];
const TOTAL = monthsFrom([2029, 1]);

/** Meses desde o início da linha do tempo, sem passar do fim dela. */
function monthsUntil(date: Date) {
  const months = monthsFrom([date.getFullYear(), date.getMonth() + 1]) + date.getDate() / 31;
  return Math.min(TOTAL, months);
}

const bar = (start: number, end: number) =>
  ({ "--from": `${(start / TOTAL) * 100}%`, "--to": `${(end / TOTAL) * 100}%` }) as CSSProperties;

export default function Education() {
  const { t: tr } = useLanguage();
  const today = monthsUntil(new Date());

  return (
    <section id="education" aria-labelledby="education-heading">
      <div className="education-info">
        <h2 id="education-heading">{tr(t.headings.education)}</h2>
        <div>
          <h3>{tr(degree.course)}</h3>
          <p className="role">{degree.school}</p>
          <p>{tr(degree.period)}</p>
        </div>
        <div>
          <h3>{tr(t.headings.languages)}</h3>
          {tr(languages).map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>

      <div id="timeline" data-today={today} data-total={TOTAL}>
        <p className="timeline-title">{tr(t.labels.timeline)}</p>
        <div className="timeline-years" aria-hidden="true">
          <span />
          {YEARS.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>
        {timeline.map(({ label, start, end, study }) => {
          const from = monthsFrom(start);
          const to = end ? monthsFrom(end) : today;
          const name = typeof label === "string" ? label : tr(label);
          const className = ["timeline-row", study && "is-study", !end && !study && "is-current"];
          return (
            <div
              key={name}
              className={className.filter(Boolean).join(" ")}
              data-start={from}
              data-end={to}
              style={bar(from, to)}
            >
              <b>{name}</b>
              <i />
              {study && <i className="is-remaining" style={bar(today, TOTAL)} />}
            </div>
          );
        })}
        <div className="timeline-now">
          <span>{tr(t.labels.today)}</span>
        </div>
        <p className="timeline-end">{tr(degree.expected)}</p>
      </div>
    </section>
  );
}

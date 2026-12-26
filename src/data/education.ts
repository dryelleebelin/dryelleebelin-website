import type { Degree, TimelineEntry } from "../types/education";
import type { Localized } from "../i18n/types";

export const degree: Degree = {
  course: {
    pt: "Bacharelado em Engenharia de Software",
    en: "Bachelor's degree in Software Engineering",
  },
  school: "Universidade Pitágoras Unopar Anhanguera",
  period: {
    pt: "Ago 2024 a dez 2028, em andamento",
    en: "Aug 2024 to Dec 2028, in progress",
  },
  shortName: {
    pt: "Engenharia de Software",
    en: "Software Engineering",
  },
  expected: {
    pt: "Conclusão prevista em dez 2028",
    en: "Expected completion in Dec 2028",
  },
};

export const languages: Localized<string[]> = {
  pt: ["Inglês B2, intermediário avançado", "Espanhol intermediário"],
  en: ["Portuguese, native", "English B2, upper intermediate", "Spanish, intermediate"],
};

/** Meses no formato [ano, mês]. Sem `end`, a barra vai até hoje. */
export const timeline: TimelineEntry[] = [
  { label: "VAR Solutions", start: [2022, 10], end: [2023, 12] },
  { label: "NDEVS Solutions", start: [2024, 5], end: [2025, 8] },
  { label: "Greens", start: [2026, 1] },
  { label: degree.shortName, start: [2024, 8], study: true },
];

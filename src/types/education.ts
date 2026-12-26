import type { Localized } from "../i18n/types";

export type Degree = {
  course: Localized;
  school: string;
  period: Localized;
  shortName: Localized;
  expected: Localized;
};

export type YearMonth = [year: number, month: number];

export type TimelineEntry = {
  label: string | Localized;
  start: YearMonth;
  end?: YearMonth;
  study?: boolean;
};

import type { Localized } from "../i18n/types";

export type SkillGroup = {
  id: string;
  title: Localized;
  description: Localized;
  techs: string[];
  others: Localized<string[]>;
};

import type { Localized } from "../i18n/types";
import type { SceneId } from "../stage/scenes";

export type Experience = {
  id: Extract<SceneId, "greens" | "postall" | "inbook" | "var">;
  company: string;
  product?: Localized;
  role: Localized;
  period: Localized;
  summary: Localized;
  highlights: { title: Localized; text: Localized }[];
  techs: Localized;
  links: { label: Localized; url: string }[];
};

import type { Localized } from "../i18n/types";
import type { SceneId } from "../stage/scenes";

export type Project = {
  title: Localized;
  description: Localized;
  techs: Localized;
  liveUrl: string;
  repoUrl: string;
};

export type Product = {
  name: string;
  detail: Localized;
  url: string;
  scene: SceneId;
};

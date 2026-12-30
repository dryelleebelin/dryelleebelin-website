import type { Localized } from "../i18n/types";
import type { SceneId } from "../stage/scenes";

export type Project = {
  /** Tela que a interface mostra enquanto o projeto está em leitura. */
  scene: SceneId;
  title: Localized;
  kind: Localized;
  description: Localized;
  highlights?: { title: Localized; text: Localized }[];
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

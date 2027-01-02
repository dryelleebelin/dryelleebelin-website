import anoiteceImage from "../assets/thumbnails/anoitece.jpg";
import entrelinhasImage from "../assets/thumbnails/entrelinhas.jpg";
import nftImage from "../assets/thumbnails/nft-landing-page.jpg";
import terciaImage from "../assets/thumbnails/tercia.jpg";
import trocacaoImage from "../assets/thumbnails/trocacao.jpg";
import type { Lang, Localized } from "../i18n/types";

export type SceneId = "site" | "greens" | "postall" | "inbook" | "var" | "anoitece" | "entrelinhas" | "tercia" | "trocacao" | "nft";

/** m fumê, d escuro, g médio, f laranja, p claro, c destaque */
type Color = "m" | "d" | "g" | "f" | "p" | "c";
type SceneText =
  | "start"
  | "deliveries"
  | "route1"
  | "route2"
  | "confirm"
  | "class1"
  | "class2"
  | "class3"
  | "class4"
  | "class5";

/** x, y, largura e altura em % da tela, raio em px, cor, camada e texto. */
export type Piece = [
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  color: Color,
  layer: number,
  text?: SceneText | "image",
];

export const PIECE_COUNT = 14;

export const COLORS: Record<Color, string> = {
  m: "#ffd9bf1c",
  d: "#00000080",
  g: "#8a707999",
  f: "#e2712c",
  p: "#f6eee8",
  c: "#ffbf92",
};

const texts: Record<SceneText, Localized> = {
  start: { pt: "Começar", en: "Start" },
  deliveries: { pt: "Entregas", en: "Deliveries" },
  route1: { pt: "Rota 1", en: "Route 1" },
  route2: { pt: "Rota 2", en: "Route 2" },
  confirm: { pt: "Confirmar entrega", en: "Confirm delivery" },
  class1: { pt: "Aula 1", en: "Class 1" },
  class2: { pt: "Aula 2", en: "Class 2" },
  class3: { pt: "Aula 3", en: "Class 3" },
  class4: { pt: "Aula 4", en: "Class 4" },
  class5: { pt: "Aula 5", en: "Class 5" },
};

export const sceneText = (key: SceneText, lang: Lang) => texts[key][lang];

const WEB = 1.5;
const PHONE = 0.5;
const TABLET = 1.28;

/** Janela de navegador com a imagem real do projeto. */
const browserPieces: Piece[] = [
  [0, 0, 100, 10, 18, "d", 1],
  [4, 3.4, 1.9, 3, 9, "c", 1],
  [7, 3.4, 1.9, 3, 9, "g", 1],
  [0, 10, 100, 90, 2, "m", 2, "image"],
];

/** Telas ilustradas: as mesmas peças mudam de lugar e viram site, painel, app, plataforma e aula. */
export const scenes: Record<SceneId, { ratio: number; pieces: Piece[]; image?: string }> = {
  site: {
    ratio: WEB,
    pieces: [
      [0, 0, 100, 10, 18, "d", 1],
      [4, 3.4, 1.9, 3, 9, "g", 1],
      [7, 3.4, 1.9, 3, 9, "g", 1],
      [6, 20, 44, 11, 8, "p", 2],
      [6, 34, 34, 11, 8, "p", 2],
      [6, 51, 38, 3.4, 6, "g", 2],
      [6, 57, 32, 3.4, 6, "g", 2],
      [6, 68, 19, 10, 9, "c", 3, "start"],
      [56, 20, 38, 46, 14, "f", 3],
      [61, 42, 28, 19, 10, "d", 4],
      [6, 86, 27, 8, 8, "m", 1],
      [36.5, 86, 27, 8, 8, "m", 1],
      [67, 86, 27, 8, 8, "m", 1],
      [86, 62, 9, 14, 99, "p", 4],
    ],
  },
  greens: {
    ratio: WEB,
    pieces: [
      [0, 0, 20, 100, 18, "d", 1],
      [3, 6, 14, 6, 6, "p", 3],
      [3, 20, 14, 4, 6, "g", 2],
      [3, 29, 14, 4, 6, "g", 2],
      [3, 38, 14, 4, 6, "g", 2],
      [25, 6, 34, 9, 8, "p", 2],
      [25, 22, 22, 22, 12, "f", 3],
      [50, 22, 22, 22, 12, "m", 1],
      [75, 22, 20, 22, 12, "m", 1],
      [25, 50, 47, 43, 12, "m", 1],
      [29, 72, 8, 17, 6, "f", 3],
      [40, 62, 8, 27, 6, "c", 4],
      [51, 67, 8, 22, 6, "f", 3],
      [75, 50, 20, 43, 12, "m", 1],
    ],
  },
  postall: {
    ratio: PHONE,
    pieces: [
      [36, 2.4, 28, 2.6, 9, "d", 1],
      [8, 9, 52, 5, 8, "p", 2, "deliveries"],
      [78, 8.6, 14, 7, 99, "f", 3],
      [8, 19, 84, 34, 18, "m", 1],
      [20, 43, 6, 3, 99, "f", 3],
      [24, 29, 4, 15.5, 9, "f", 2],
      [24, 28, 48, 2, 9, "f", 2],
      [66, 25.5, 12, 6, 99, "c", 4],
      [8, 57, 84, 10, 14, "g", 2, "route1"],
      [8, 69, 84, 10, 14, "m", 1, "route2"],
      [80, 60, 8, 4, 99, "p", 3],
      [80, 72, 8, 4, 99, "f", 3],
      [8, 83, 84, 9, 16, "p", 4, "confirm"],
      [36, 95.5, 28, 1, 9, "f", 2],
    ],
  },
  inbook: {
    ratio: TABLET,
    pieces: [
      [0, 0, 100, 13, 18, "d", 1],
      [5, 4, 24, 5, 8, "p", 2],
      [86, 3.5, 8, 6, 99, "f", 3],
      [5, 19, 56, 74, 14, "m", 1],
      [10, 64, 7, 22, 6, "f", 3],
      [20, 54, 7, 32, 6, "f", 3],
      [30, 58, 7, 28, 6, "f", 3],
      [40, 40, 7, 46, 6, "f", 3],
      [50, 30, 7, 56, 6, "c", 4],
      [66, 19, 29, 22, 14, "p", 2],
      [66, 45, 29, 14, 12, "m", 1],
      [66, 62, 29, 14, 12, "m", 1],
      [66, 79, 29, 14, 12, "m", 1],
      [10, 24, 22, 5, 6, "g", 2],
    ],
  },
  var: {
    ratio: WEB,
    pieces: [
      [4, 6, 60, 62, 14, "m", 1],
      [29, 29, 10, 16, 99, "p", 4],
      [4, 73, 60, 2.4, 9, "g", 2],
      [4, 73, 25, 2.4, 9, "c", 3],
      [4, 81, 38, 6, 8, "p", 2],
      [4, 90, 28, 3.4, 6, "g", 2],
      [69, 6, 27, 14, 10, "f", 3, "class1"],
      [69, 23, 27, 14, 10, "m", 1, "class2"],
      [69, 40, 27, 14, 10, "m", 1, "class3"],
      [69, 57, 27, 14, 10, "m", 1, "class4"],
      [69, 74, 27, 14, 10, "m", 1, "class5"],
      [91, 11, 2.8, 4.2, 99, "p", 4],
      [28, 71.6, 3.2, 5, 99, "p", 4],
      [69, 91, 18, 3, 6, "g", 2],
    ],
  },
  anoitece: { ratio: WEB, pieces: browserPieces, image: anoiteceImage },
  entrelinhas: { ratio: WEB, pieces: browserPieces, image: entrelinhasImage },
  tercia: { ratio: WEB, pieces: browserPieces, image: terciaImage },
  trocacao: { ratio: WEB, pieces: browserPieces, image: trocacaoImage },
  nft: { ratio: WEB, pieces: browserPieces, image: nftImage },
};

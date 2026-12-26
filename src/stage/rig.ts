import projectImage from "../assets/thumbnails/nft-landing-page.jpg";
import type { Lang } from "../i18n/types";
import { COLORS, PIECE_COUNT, sceneText, scenes, type SceneId } from "./scenes";

const LIGHT_COLORS = "fpc";

export type Rig = ReturnType<typeof createRig>;

/** Interface em camadas: peças que se reorganizam para formar cada tela. */
export function createRig(root: HTMLElement, planeCount: number) {
  root.replaceChildren();
  const make = (className: string, parent: HTMLElement, tag = "div") => {
    const el = document.createElement(tag);
    el.className = className;
    parent.append(el);
    return el;
  };

  const planes = Array.from({ length: planeCount }, () => make("rig-plane", root));
  const sheets = planes.map((p) => make("rig-sheet", p));
  const tags = planes.map((p) => make("rig-tag", p, "span"));
  const pieces = Array.from({ length: PIECE_COUNT }, () => {
    const piece = make("rig-piece", planes[1]);
    make("", piece, "span");
    return piece;
  });

  let current = "";
  let ratio = 1.5;

  const rig = {
    root,
    planes,
    sheets,
    tags,
    pieces,
    height: 0,
    fit(maxWidth: number, maxHeight: number) {
      rig.height = Math.min(maxHeight, maxWidth / ratio);
      root.style.width = `${rig.height * ratio}px`;
      root.style.height = `${rig.height}px`;
    },
    show(id: SceneId, lang: Lang, maxWidth: number, maxHeight: number) {
      const key = `${id}-${lang}`;
      if (key === current) return;
      current = key;
      const scene = scenes[id];
      ratio = scene.ratio;
      rig.fit(maxWidth, maxHeight);

      pieces.forEach((el, i) => {
        const piece = scene.pieces[i];
        if (!piece) {
          el.style.opacity = "0";
          return;
        }
        const [x, y, w, h, radius, color, layer, text] = piece;
        Object.assign(el.style, {
          opacity: "1",
          left: `${x}%`,
          top: `${y}%`,
          width: `${w}%`,
          height: `${h}%`,
          borderRadius: `${radius}px`,
          background: COLORS[color],
          color: LIGHT_COLORS.includes(color) ? "#150e10" : "#f1ecea",
        });
        el.dataset.layer = String(layer);
        el.dataset.color = color;
        const content = el.firstElementChild as HTMLElement;
        content.replaceChildren();
        if (text === "image") {
          const img = new Image();
          img.src = projectImage;
          img.alt = "";
          content.append(img);
        } else if (text) {
          content.textContent = sceneText(text, lang);
        }
      });
    },
  };
  return rig;
}

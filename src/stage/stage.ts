import Lenis from "lenis";
import type { Lang } from "../i18n/types";
import { createCodeBackground } from "./codeBackground";
import { clamp, isSmall, mix, smooth } from "./math";
import { createRig } from "./rig";
import type { SceneId } from "./scenes";

/** Marcação que o palco espera: cada parada tem data-scene; as de Habilidades também têm data-skill. */
type Stop = { el: HTMLElement; scene: SceneId; skill: number | null; side: 1 | -1 };

const byId = (id: string) => document.getElementById(id)!;

export type Stage = {
  /** Chamar depois que o React trocar os textos: mede de novo e mantém a pessoa na mesma seção. */
  setLanguage: (lang: Lang, skillTitles: string[]) => void;
  destroy: () => void;
};

/**
 * Move tudo o que depende da rolagem: fundo, interface em camadas, nome,
 * linha do tempo de Formação e painel de contato.
 */
export function createStage(initialLang: Lang, skillTitles: string[], reduced: boolean): Stage {
  const root = document.documentElement;
  const main = byId("main-content");
  const layer = byId("stage");
  const canvas = byId("stage-canvas") as HTMLCanvasElement;
  const shadeLeft = byId("shade-left");
  const shadeRight = byId("shade-right");
  const dim = byId("stage-dim");
  const veil = byId("veil");
  const name = byId("site-name");
  const role = byId("site-role");
  const nav = byId("site-nav");
  const skillsSection = byId("techs");
  const education = byId("education");
  const timeline = byId("timeline");
  const contact = byId("contact");

  const background = createCodeBackground(canvas, reduced);
  layer.classList.toggle("no-webgl", !background);
  const rig = createRig(byId("rig"), skillTitles.length);

  let lang = initialLang;
  let stops: Stop[] = [];
  let sections: HTMLElement[] = [];
  let peek: SceneId | null = null;
  let scrollTop = window.scrollY;
  let nameHeight = 0;
  let nameTop = 0;
  let nameSize = 100;
  let seenSection = "";
  // Onde a pessoa está: seção e quanto dela já passou. Usado ao trocar de idioma.
  let anchor = { index: 0, ratio: 0 };

  const rigArea = (): [number, number] =>
    isSmall()
      ? [window.innerWidth * 0.74, window.innerHeight * 0.235]
      : [window.innerWidth * 0.4, window.innerHeight * 0.6];

  function collect() {
    stops = [...main.querySelectorAll<HTMLElement>("[data-scene]")].map((el) => ({
      el,
      scene: el.dataset.scene as SceneId,
      skill: el.dataset.skill === undefined ? null : Number(el.dataset.skill),
      side: skillsSection.contains(el) ? -1 : 1,
    }));
    sections = [...main.querySelectorAll<HTMLElement>(":scope > section")];
  }

  function measure() {
    nameHeight = name.offsetHeight;
    nameTop = role.offsetTop - nameHeight * (isSmall() ? 1.12 : 1.15);
    nameSize = parseFloat(getComputedStyle(name).fontSize);
  }

  function place(y: number, velocity: number) {
    scrollTop = y;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const small = isSmall();
    const opened = smooth(clamp(y / (vh * 0.9)));

    // Em que parada estamos, de que lado fica a interface e quanto ela se desmonta entre uma e outra.
    const firstSkill = stops.findIndex((s) => s.skill !== null);
    const lastSkill = stops.findLastIndex((s) => s.skill !== null);
    let side: number = stops[0].side;
    let fold = 0;
    let active = 0;
    stops.forEach((stop, i) => {
      if (i === 0) return;
      const start = vh * (small ? 0.88 : 1);
      const t = clamp((start - stop.el.getBoundingClientRect().top) / (vh * (small ? 0.5 : 0.72)));
      side += (stop.side - stops[i - 1].side) * smooth(t);
      if (t >= 0.5) active = i;
      const betweenSkills = i > firstSkill && stop.skill !== null;
      if (!betweenSkills && i > 1) {
        fold = Math.max(fold, Math.sin(Math.PI * t) * (i > lastSkill + 1 ? 0.45 : 1));
      }
    });
    const stop = stops[active];
    const inSkills = stop.skill !== null;
    const educationTop = education.getBoundingClientRect().top;
    const contactTop = contact.getBoundingClientRect().top;

    // 1 = camadas abertas, 0 = tela montada
    let open = Math.max(1 - opened, fold * 0.85, inSkills ? 1 : 0);
    if (inSkills) {
      const enter = clamp((vh * 0.9 - stops[firstSkill].el.getBoundingClientRect().top) / (vh * 0.4));
      open = Math.max(open * enter, fold * 0.85);
    }
    if (reduced) open = Math.round(open);

    rig.show(peek ?? stop.scene, lang, ...rigArea());
    stops.forEach((s) => {
      if (s.skill !== null) s.el.toggleAttribute("data-active", small || s === stop);
    });

    const section =
      contactTop < vh * 0.5 ? contact : educationTop < vh * 0.5 ? education : stop.el.closest("section")!;
    nav.querySelectorAll("a").forEach((a) => {
      if (a.hash === `#${section.id}`) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    if (small && section.id !== seenSection) {
      const link = nav.querySelector<HTMLElement>("[aria-current]");
      nav.scrollTo({ left: link ? link.offsetLeft - 60 : 0, behavior: reduced ? "auto" : "smooth" });
    }
    seenSection = section.id;

    // De Formação em diante a interface deixa de ser fixa: sobe junto com a página.
    const stageHeight = small ? vh * 0.41 : vh;
    const lifted = Math.max(0, stageHeight - educationTop);
    const gone = clamp(lifted / (small ? stageHeight : vh * 0.8));
    const gap = rig.height * 0.21 * open;
    const lean = reduced ? 0 : clamp(velocity / 14, -5, 5);
    const cx = small ? vw * 0.5 : vw * (0.5 + 0.238 * side);
    const cy = (small ? mix(vh * 0.36, vh * 0.262, opened) : mix(vh * 0.43, vh * 0.53, opened)) - lifted;
    const turn = small ? 1 : mix(1, side, clamp(opened * 2));
    rig.root.style.visibility = gone >= 1 && cy < -rig.height ? "hidden" : "";
    rig.root.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%) translateY(${open * 27}%) rotateX(${open * 57 + lean}deg) rotateZ(${-open * 38 * turn}deg) rotateY(${small ? 0 : (1 - open) * -side * 9}deg) scale(${1 - open * 0.2})`;
    rig.root.style.setProperty("--open", String(open));
    rig.planes.forEach((plane, i) => {
      const hot = inSkills && !peek && i === stop.skill;
      plane.style.transform = `translateZ(${i * gap}px)`;
      plane.classList.toggle("is-active", hot);
      rig.tags[i].style.opacity = hot ? "1" : "0";
      rig.sheets[i].style.opacity = String(open);
    });
    rig.pieces.forEach((piece) => {
      const z = Number(piece.dataset.layer) || 1;
      piece.style.transform = `translateZ(${(z - 1) * gap + z * (0.6 + (1 - open) * 5)}px)`;
    });

    const panel = reduced ? 1 : smooth(clamp((vh - contactTop) / (vh * 0.86)));
    const panelOpen = panel > 0.96 && contactTop < 60;
    contact.style.setProperty("--open", String(panel));
    root.classList.toggle("contact-open", panelOpen);

    shadeLeft.style.opacity = String(opened * clamp(side * 0.5 + 0.5) * (1 - gone * 0.55));
    shadeRight.style.opacity = String(opened * clamp(0.5 - side * 0.5));
    dim.style.opacity = String(gone * 0.9);
    veil.style.opacity = String(opened);
    background?.set({
      progress: y / Math.max(1, root.scrollHeight - vh),
      brightness: mix(1, 0.82, opened),
      side: clamp(0.5 - side * 0.5),
      paused: panelOpen,
    });

    // O nome desce de título a assinatura sem quebrar de linha.
    const shrink = small ? smooth(clamp((y * 1.45) / (nameTop - 11))) : opened;
    const nameScale = mix(1, (small ? 23 : 30) / nameSize, shrink);
    const nameY = small ? Math.max(11, nameTop - y * 1.45) : mix(nameTop, 26, opened);
    name.style.transform = `translate(${small ? 20 : vw * 0.05}px,${nameY}px) scale(${nameScale})`;
    role.style.transform = small ? `translateY(${-y * 1.45}px)` : "";
    role.style.opacity = String(1 - clamp(opened * 2));
    layer.style.setProperty("--hero", String(1 - opened));
    if (small) {
      const cut = (Math.max(40, 104 - (y / vh) * 100) / 100) * vh;
      layer.style.setProperty("--cut", `${Math.min(cut, educationTop)}px`);
    }

    // Linha do tempo: as barras crescem com a rolagem até hoje.
    const today = Number(timeline.dataset.today);
    const total = Number(timeline.dataset.total);
    const seen = clamp((vh * 0.94 - timeline.getBoundingClientRect().top) / (vh * 0.44));
    const grown = reduced ? 1 : smooth(seen);
    const month = grown * today;
    timeline.querySelectorAll<HTMLElement>("[data-start]").forEach((row) => {
      const start = Number(row.dataset.start);
      const length = Number(row.dataset.end) - start;
      row.style.setProperty("--fill", String(clamp((month - start) / length)));
    });
    timeline.style.setProperty("--now", `${(month / total) * 100}%`);
    timeline.style.setProperty("--label", grown > 0.98 ? "1" : "0");

    const index = Math.max(
      0,
      sections.findLastIndex((s) => s.getBoundingClientRect().top <= vh * 0.4),
    );
    const rect = sections[index].getBoundingClientRect();
    anchor = { index, ratio: -rect.top / rect.height };
  }

  const refresh = () => place(scrollTop, 0);

  collect();
  measure();
  rig.tags.forEach((tag, i) => (tag.textContent = skillTitles[i]));

  // Rolagem suave com a roda do mouse. Quem pede menos movimento fica com a rolagem do navegador.
  let lenis: Lenis | null = null;
  const onNativeScroll = () => place(window.scrollY, 0);
  if (reduced) {
    window.addEventListener("scroll", onNativeScroll, { passive: true });
  } else {
    lenis = new Lenis({ lerp: 0.09, anchors: true, autoRaf: true });
    lenis.on("scroll", ({ scroll, velocity }) => place(scroll, velocity));
  }

  const onResize = () => {
    rig.fit(...rigArea());
    measure();
    refresh();
  };
  window.addEventListener("resize", onResize);

  // Passar por um produto da lista mostra a tela dele.
  const setPeek = (e: Event) => {
    const link = (e.target as Element).closest?.<HTMLElement>("[data-peek]");
    const goingTo = (e as PointerEvent | FocusEvent).relatedTarget as Node | null;
    const leaving = (e.type === "pointerout" || e.type === "focusout") && !link?.contains(goingTo);
    const next = link && !leaving ? (link.dataset.peek as SceneId) : null;
    if (next === peek) return;
    peek = next;
    refresh();
  };
  const peekEvents = ["pointerover", "pointerout", "focusin", "focusout"];
  peekEvents.forEach((type) => main.addEventListener(type, setPeek));

  let alive = true;
  document.fonts.ready.then(() => alive && onResize());
  refresh();

  return {
    setLanguage(nextLang, titles) {
      if (nextLang === lang) return;
      lang = nextLang;
      const { index, ratio } = anchor;
      rig.tags.forEach((tag, i) => (tag.textContent = titles[i]));
      collect();
      measure();
      const target = sections[index].offsetTop + ratio * sections[index].offsetHeight;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(target, { immediate: true, force: true });
      } else {
        window.scrollTo(0, target);
      }
      place(window.scrollY, 0);
      if (!reduced) main.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
    },
    destroy() {
      alive = false;
      lenis?.destroy();
      background?.destroy();
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", onResize);
      peekEvents.forEach((type) => main.removeEventListener(type, setPeek));
      root.classList.remove("contact-open");
    },
  };
}

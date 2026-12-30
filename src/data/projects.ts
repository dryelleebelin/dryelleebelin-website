import type { Product, Project } from "../types/project";

export const projects: Project[] = [
  {
    scene: "trocacao",
    title: { pt: "Trocação", en: "Trocação" },
    kind: { pt: "Projeto pessoal, 2026", en: "Personal project, 2026" },
    description: {
      pt: "Uma bateria eletrônica em que os instrumentos são as oito armas do Muay Thai. Você monta um combo de oito tempos, ouve o ritmo, vê um lutador executar e descobre onde o corpo trava. O aplicativo também corrige a sequência e serve de cronômetro para treinar.",
      en: "A drum machine whose instruments are the eight weapons of Muay Thai. You build an eight-beat combo, hear the rhythm, watch a fighter perform it and find out where the body gets stuck. The app also fixes the sequence and works as a round timer for training. Its interface is in Portuguese.",
    },
    highlights: [
      {
        title: { pt: "Correção do combo", en: "Combo correction" },
        text: {
          pt: "Aponta quando dois golpes seguidos saem do mesmo lado e troca o que trava pelo do outro lado. A regra fica separada da interface e tem testes próprios.",
          en: "Points out when two strikes in a row come from the same side and swaps the one that gets stuck for its opposite. The rule is kept apart from the interface and has its own tests.",
        },
      },
      {
        title: { pt: "Ritmo preciso", en: "Precise rhythm" },
        text: {
          pt: "A grade e o lutador seguem o relógio do áudio, então o que acende na tela é o que está soando. Os sons são sintetizados no navegador.",
          en: "The grid and the fighter follow the audio clock, so what lights up on screen is what you are hearing. Sounds are synthesized in the browser.",
        },
      },
      {
        title: { pt: "Uso sem internet", en: "Works offline" },
        text: {
          pt: "Dá para instalar no celular e treinar em modo avião. Os combos ficam guardados no aparelho e podem ser compartilhados por link.",
          en: "It can be installed on a phone and used in airplane mode. Combos are stored on the device and can be shared through a link.",
        },
      },
    ],
    techs: {
      pt: "React, TypeScript, Vite, Web Audio, Canvas, IndexedDB, PWA, Vitest e Playwright",
      en: "React, TypeScript, Vite, Web Audio, Canvas, IndexedDB, PWA, Vitest and Playwright",
    },
    liveUrl: "https://trocacao-ecru.vercel.app/",
    repoUrl: "https://github.com/dryelleebelin/trocacao",
  },
  {
    scene: "nft",
    title: { pt: "Landing Page NFT", en: "NFT Landing Page" },
    kind: { pt: "Projeto pessoal, 2025", en: "Personal project, 2025" },
    description: {
      pt: "Uma landing page responsiva para a apresentação de um projeto NFT, com foco em performance, animações fluidas e uma estrutura de componentes fácil de ampliar.",
      en: "A responsive landing page presenting an NFT project, focused on performance, fluid animations and a component structure that is easy to extend.",
    },
    techs: {
      pt: "Next.js, React, TypeScript, Tailwind CSS e Motion",
      en: "Next.js, React, TypeScript, Tailwind CSS and Motion",
    },
    liveUrl: "https://nft-landing-ui.vercel.app/",
    repoUrl: "https://github.com/dryelleebelin/nft-landing-page",
  },
];

/** Produtos das empresas em que ela atuou. `scene` é a tela que aparece ao passar o mouse. */
export const products: Product[] = [
  {
    name: "Greens Corp",
    detail: {
      pt: "Web, Greens Pharmaceutical Corp",
      en: "Web, Greens Pharmaceutical Corp",
    },
    url: "https://www.greens-corp.com/",
    scene: "greens",
  },
  {
    name: "Be4Hope",
    detail: {
      pt: "Web, Greens Pharmaceutical Corp",
      en: "Web, Greens Pharmaceutical Corp",
    },
    url: "https://be4hope.org/",
    scene: "site",
  },
  {
    name: "PostallLOG",
    detail: {
      pt: "Aplicativo mobile, NDEVS Solutions",
      en: "Mobile app, NDEVS Solutions",
    },
    url: "https://postall-log.com.br/",
    scene: "postall",
  },
  {
    name: "In.book",
    detail: {
      pt: "Plataforma web, NDEVS para Incube Metrics",
      en: "Web platform, NDEVS for Incube Metrics",
    },
    url: "https://inbook.incubemetrics.com/",
    scene: "inbook",
  },
];

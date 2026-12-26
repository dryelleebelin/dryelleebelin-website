import type { Product, Project } from "../types/project";

export const project: Project = {
  title: {
    pt: "Landing Page NFT",
    en: "NFT Landing Page",
  },
  description: {
    pt: "Projeto pessoal de 2025: uma landing page responsiva para a apresentação de um projeto NFT, com foco em performance, animações fluidas e uma estrutura de componentes fácil de ampliar.",
    en: "A personal project from 2025: a responsive landing page presenting an NFT project, focused on performance, fluid animations and a component structure that is easy to extend.",
  },
  techs: {
    pt: "Next.js, React, TypeScript, Tailwind CSS e Motion",
    en: "Next.js, React, TypeScript, Tailwind CSS and Motion",
  },
  liveUrl: "https://nft-landing-ui.vercel.app/",
  repoUrl: "https://github.com/dryelleebelin/nft-landing-page",
};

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

import react from "../assets/tech/react.svg";
import nextjs from "../assets/tech/nextjs.svg";
import typescript from "../assets/tech/typescript.svg";
import javascript from "../assets/tech/javascript.svg";
import html from "../assets/tech/html.svg";
import css from "../assets/tech/css.svg";
import sass from "../assets/tech/sass.png";
import tailwind from "../assets/tech/tailwind.svg";
import bootstrap from "../assets/tech/bootstrap.svg";
import vite from "../assets/tech/vite.svg";
import node from "../assets/tech/node.png";
import csharp from "../assets/tech/csharp.svg";
import python from "../assets/tech/python.svg";
import firebase from "../assets/tech/firebase.svg";
import git from "../assets/tech/git.svg";
import jest from "../assets/tech/jest.png";
import docker from "../assets/tech/docker.svg";
import aws from "../assets/tech/aws.png";
import vercel from "../assets/tech/vercel.png";
import figma from "../assets/tech/figma.svg";

/** Logo de cada tecnologia. `invert` clareia os logos pretos, que sumiriam no fundo escuro. */
export const techLogos: Record<string, { src: string; invert?: boolean }> = {
  React: { src: react },
  "Next.js": { src: nextjs, invert: true },
  TypeScript: { src: typescript },
  JavaScript: { src: javascript },
  HTML: { src: html },
  CSS: { src: css },
  Sass: { src: sass },
  "Tailwind CSS": { src: tailwind },
  Bootstrap: { src: bootstrap },
  Vite: { src: vite },
  "React Native": { src: react },
  "Node.js": { src: node },
  "C#": { src: csharp },
  Python: { src: python },
  Firebase: { src: firebase },
  Git: { src: git },
  Jest: { src: jest },
  Docker: { src: docker },
  AWS: { src: aws },
  Vercel: { src: vercel, invert: true },
  Figma: { src: figma },
};

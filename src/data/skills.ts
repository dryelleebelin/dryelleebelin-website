import type { SkillGroup } from "../types/skill";

/** `techs` aparecem com o logo (ver data/techLogos.ts). `others` são itens sem logo próprio, listados em texto. */
export const skills: SkillGroup[] = [
  {
    id: "front-end",
    title: {
      pt: "Front-end",
      en: "Front end",
    },
    description: {
      pt: "Interfaces responsivas e escaláveis, com padrões de código definidos e revisados.",
      en: "Responsive, scalable interfaces with defined and reviewed code standards.",
    },
    techs: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Sass",
      "Tailwind CSS",
      "Bootstrap",
      "Vite",
    ],
    others: {
      pt: ["Styled-components"],
      en: ["Styled-components"],
    },
  },
  {
    id: "mobile",
    title: {
      pt: "Mobile",
      en: "Mobile",
    },
    description: {
      pt: "Aplicativos para Android e iOS, do desenvolvimento à publicação na App Store e no Google Play.",
      en: "Apps for Android and iOS, from development to release on the App Store and Google Play.",
    },
    techs: ["React Native"],
    others: {
      pt: ["Android Studio"],
      en: ["Android Studio"],
    },
  },
  {
    id: "back-end",
    title: {
      pt: "Back-end e dados",
      en: "Back end and data",
    },
    description: {
      pt: "Criação e consumo de APIs REST e integração com sistemas externos.",
      en: "Building and consuming REST APIs and integrating external systems.",
    },
    techs: ["Node.js", "C#", "Python", "Firebase"],
    others: {
      pt: ["APIs REST", "Java", "SQL"],
      en: ["REST APIs", "Java", "SQL"],
    },
  },
  {
    id: "quality",
    title: {
      pt: "Qualidade e entrega",
      en: "Quality and delivery",
    },
    description: {
      pt: "Code review, testes e validação técnica antes de cada entrega.",
      en: "Code review, testing and technical validation before each delivery.",
    },
    techs: ["Git", "Jest", "Docker", "AWS", "Vercel"],
    others: {
      pt: ["CI/CD", "ferramentas de IA para desenvolvimento"],
      en: ["CI/CD", "AI development tools"],
    },
  },
  {
    id: "design",
    title: {
      pt: "Design e métodos",
      en: "Design and methods",
    },
    description: {
      pt: "Trabalho próximo a designers, com atenção à experiência do usuário.",
      en: "Close work with designers, with attention to the user experience.",
    },
    techs: ["Figma"],
    others: {
      pt: ["UI/UX", "design responsivo", "Scrum", "metodologias ágeis"],
      en: ["UI/UX", "responsive design", "Scrum", "agile methods"],
    },
  },
];

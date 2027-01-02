import type { ContactData } from "../types/contact";
import { INK, button, footer, highlight, page, title } from "./layout";

const SITE = "https://dryelleebelin.com";
const LINKEDIN = "https://www.linkedin.com/in/dryelleebelin";

const TEXTS = {
  pt: {
    lang: "pt-BR",
    subject: "Recebi sua mensagem",
    title: ["Olá! ", "Recebi sua mensagem", " e respondo assim que puder."],
    thanks: "Obrigada por escrever pelo meu portfólio.",
    more: "Se quiser acrescentar alguma coisa, é só responder a este e-mail.",
    button: "Ver meu portfólio",
    linkedin: "Também estou no",
    role: "Desenvolvedora de Software",
    reason:
      "Este é um aviso automático: seu e-mail foi informado no formulário de dryelleebelin.com. Se não foi você, pode ignorar.",
  },
  en: {
    lang: "en",
    subject: "I got your message",
    title: ["Hi! ", "I got your message", " and will reply as soon as I can."],
    thanks: "Thank you for writing through my portfolio.",
    more: "If you would like to add anything, just reply to this email.",
    button: "See my portfolio",
    linkedin: "You can also find me on",
    role: "Software Developer",
    reason:
      "This is an automatic message: your email was entered in the form at dryelleebelin.com. If it wasn't you, you can ignore it.",
  },
};

/**
 * Aviso para quem escreveu. Não repete nada do que foi digitado: qualquer um pode informar
 * o e-mail de outra pessoa, e o texto viraria um jeito de mandar spam por este domínio.
 */
export function confirmationEmail(language: ContactData["language"]) {
  const text = TEXTS[language];
  const [before, main, after] = text.title;

  return {
    subject: text.subject,
    html: page({
      lang: text.lang,
      preview: `${text.thanks} ${text.more}`,
      content: `${title(`${before}${highlight(main)}${after}`)}
<p style="margin:0 0 26px">${text.thanks} ${text.more}</p>
<p style="margin:0 0 30px"><strong>Dryelle Ebelin</strong><br>${text.role}</p>
${button(SITE, text.button)}
<p style="margin:26px 0 0">${text.linkedin} <a href="${LINKEDIN}" style="color:${INK};font-weight:bold;text-decoration:underline">LinkedIn</a>.</p>
${footer(text.reason)}`,
    }),
    text: `${text.title.join("")}

${text.thanks} ${text.more}

Dryelle Ebelin
${text.role}

${SITE}
${LINKEDIN}

${text.reason}`,
  };
}

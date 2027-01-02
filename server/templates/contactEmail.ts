import type { ContactData } from "../types/contact";
import { INK, button, escapeHtml, footer, highlight, page, title } from "./layout";

const date = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" });
const time = new Intl.DateTimeFormat("pt-BR", { timeStyle: "short", timeZone: "America/Sao_Paulo" });

const origin = (sentAt: Date) =>
  `Enviada pelo formulário de dryelleebelin.com em ${date.format(sentAt)}, às ${time.format(sentAt)}.`;

/** E-mail que chega para a Dryelle. Repete a frase do formulário. */
export function contactEmailHtml({ name, email, subject, message }: ContactData, sentAt: Date) {
  const replyLink = escapeHtml(
    `mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent(`Re: ${subject}`)}`,
  );

  return page({
    lang: "pt-BR",
    preview: message.replace(/\s+/g, " "),
    content: `${title(`Olá, Dryelle. Meu nome é ${highlight(escapeHtml(name))} e quero falar sobre ${highlight(escapeHtml(subject))}.`)}
<p style="margin:0 0 26px">${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
<p style="margin:0 0 30px">Pode me responder em <a href="${replyLink}" style="color:${INK};font-weight:bold;text-decoration:underline">${escapeHtml(email)}</a>.</p>
${button(replyLink, `Responder a ${escapeHtml(name.split(" ")[0])}`)}
${footer(origin(sentAt))}`,
  });
}

/** Versão sem formatação, para leitores que não mostram HTML. */
export function contactEmailText({ name, email, subject, message }: ContactData, sentAt: Date) {
  return `Olá, Dryelle. Meu nome é ${name} e quero falar sobre ${subject}.

${message}

Pode me responder em ${email}.

${origin(sentAt)}`;
}

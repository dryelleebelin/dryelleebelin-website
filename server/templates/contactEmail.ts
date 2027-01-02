import type { ContactData } from "../types/contact";

const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const INK = "#1a0c05";
const PREVIEW_LENGTH = 140;

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** O texto vem de qualquer visitante, então nunca entra no HTML sem passar por aqui. */
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => ENTITIES[char]);

const date = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" });
const time = new Intl.DateTimeFormat("pt-BR", { timeStyle: "short", timeZone: "America/Sao_Paulo" });

const footer = (sentAt: Date) =>
  `Enviada pelo formulário de dryelleebelin.com em ${date.format(sentAt)}, às ${time.format(sentAt)}.`;

const highlight = (text: string) =>
  `<span style="font-weight:bold;border-bottom:3px solid #f08a4b">${escapeHtml(text)}</span>`;

/** Repete a frase do formulário. Usa tabelas e estilos na própria tag porque os leitores de e-mail ignoram o resto. */
export function contactEmailHtml({ name, email, subject, message }: ContactData, sentAt: Date) {
  const replyLink = escapeHtml(
    `mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent(`Re: ${subject}`)}`,
  );
  const firstName = escapeHtml(name.split(" ")[0]);
  const preview = escapeHtml(message.replace(/\s+/g, " ").slice(0, PREVIEW_LENGTH));

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>@media(max-width:480px){.body{padding:28px 20px!important}.title{font-size:25px!important;line-height:39px!important}}</style>
</head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden">${preview}${"&#8199;&#847; ".repeat(PREVIEW_LENGTH)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px"><tr>
<td class="body" style="padding:40px 24px 36px;font:17px/28px ${FONT};color:${INK};word-break:break-word">
<img src="https://dryelleebelin.com/favicon.png" width="44" height="44" alt="Portfólio" style="display:block;border-radius:10px;margin:0 0 32px">
<h1 class="title" style="margin:0 0 30px;font:normal 31px/46px ${FONT};letter-spacing:-.4px;color:${INK}">Olá, Dryelle. Meu nome é ${highlight(name)} e quero falar sobre ${highlight(subject)}.</h1>
<p style="margin:0 0 26px">${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
<p style="margin:0 0 30px">Pode me responder em <a href="${replyLink}" style="color:${INK};font-weight:bold;text-decoration:underline">${escapeHtml(email)}</a>.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:${INK};border-radius:8px"><a href="${replyLink}" style="display:inline-block;padding:14px 22px;font:bold 16px/20px ${FONT};color:#ffffff;text-decoration:none">Responder a ${firstName}</a></td></tr></table>
<p style="margin:44px 0 0;font-size:14px;line-height:22px;color:#75655b">${footer(sentAt)}</p>
</td></tr></table>
</td></tr></table>
</body>
</html>`;
}

/** Versão sem formatação, para leitores que não mostram HTML. */
export function contactEmailText({ name, email, subject, message }: ContactData, sentAt: Date) {
  return `Olá, Dryelle. Meu nome é ${name} e quero falar sobre ${subject}.

${message}

Pode me responder em ${email}.

${footer(sentAt)}`;
}

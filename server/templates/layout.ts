export const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";
export const INK = "#1a0c05";

const PREVIEW_LENGTH = 140;

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** O texto vem de qualquer visitante, então nunca entra no HTML sem passar por aqui. */
export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => ENTITIES[char]);

export const highlight = (html: string) =>
  `<span style="font-weight:bold;border-bottom:3px solid #f08a4b">${html}</span>`;

export const title = (html: string) =>
  `<h1 class="title" style="margin:0 0 30px;font:normal 31px/46px ${FONT};letter-spacing:-.4px;color:${INK}">${html}</h1>`;

export const button = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:${INK};border-radius:8px"><a href="${href}" style="display:inline-block;padding:14px 22px;font:bold 16px/20px ${FONT};color:#ffffff;text-decoration:none">${label}</a></td></tr></table>`;

export const footer = (html: string) =>
  `<p style="margin:44px 0 0;font-size:14px;line-height:22px;color:#75655b">${html}</p>`;

interface Page {
  lang: string;
  /** Resumo que aparece na caixa de entrada, ao lado do assunto. */
  preview: string;
  content: string;
}

/** Usa tabelas e estilos na própria tag porque os leitores de e-mail ignoram o resto. */
export const page = ({ lang, preview, content }: Page) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>@media(max-width:480px){.body{padding:28px 20px!important}.title{font-size:25px!important;line-height:39px!important}}</style>
</head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(preview.slice(0, PREVIEW_LENGTH))}${"&#8199;&#847; ".repeat(PREVIEW_LENGTH)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px"><tr>
<td class="body" style="padding:40px 24px 36px;font:17px/28px ${FONT};color:${INK};word-break:break-word">
<img src="https://dryelleebelin.com/favicon.png" width="44" height="44" alt="Dryelle Ebelin" style="display:block;border-radius:10px;margin:0 0 32px">
${content}
</td></tr></table>
</td></tr></table>
</body>
</html>`;

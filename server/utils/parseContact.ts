import type { ContactData } from "../types/contact";

/** Nome e assunto têm o mesmo limite dos campos do formulário. */
const MAX_LENGTH = {
  name: 50,
  subject: 80,
  message: 5000,
  email: 254,
};
type Field = keyof typeof MAX_LENGTH;

const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const oneLine = (text: string) => text.replace(/\s+/g, " ");

/** Confere e limpa o que chegou. Devolve uma mensagem de erro quando algo não serve. */
export function parseContact(body: unknown): ContactData | string {
  const input = (body ?? {}) as Record<string, unknown>;
  const read = (field: Field) => {
    const value = input[field];
    return typeof value === "string" ? value.trim() : "";
  };
  const data: ContactData = {
    name: oneLine(read("name")),
    email: read("email"),
    subject: oneLine(read("subject")),
    message: read("message"),
    language: input.language === "en" ? "en" : "pt",
  };
  const fields = Object.keys(MAX_LENGTH) as Field[];

  if (fields.some((field) => !data[field])) return "Preencha todos os campos.";
  if (fields.some((field) => data[field].length > MAX_LENGTH[field])) return "Texto longo demais.";
  if (!EMAIL.test(data.email)) return "E-mail inválido.";
  return data;
}

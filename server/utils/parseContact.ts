import type { ContactData } from "../types/contact";

/** Nome e assunto têm o mesmo limite dos campos do formulário. */
const MAX_LENGTH: Record<keyof ContactData, number> = {
  name: 50,
  subject: 80,
  message: 5000,
  email: 254,
};
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const oneLine = (text: string) => text.replace(/\s+/g, " ");

/** Confere e limpa o que chegou. Devolve uma mensagem de erro quando algo não serve. */
export function parseContact(body: unknown): ContactData | string {
  const input = (body ?? {}) as Record<string, unknown>;
  const read = (field: keyof ContactData) => {
    const value = input[field];
    return typeof value === "string" ? value.trim() : "";
  };
  const data: ContactData = {
    name: oneLine(read("name")),
    email: read("email"),
    subject: oneLine(read("subject")),
    message: read("message"),
  };
  const fields = Object.keys(MAX_LENGTH) as (keyof ContactData)[];

  if (fields.some((field) => !data[field])) return "Preencha todos os campos.";
  if (fields.some((field) => data[field].length > MAX_LENGTH[field])) return "Texto longo demais.";
  if (!EMAIL.test(data.email)) return "E-mail inválido.";
  return data;
}

import { createHash } from "node:crypto";
import { Resend } from "resend";
import { confirmationEmail } from "../templates/confirmationEmail";
import { contactEmailHtml, contactEmailText } from "../templates/contactEmail";
import type { ContactData } from "../types/contact";

const resend = new Resend(process.env.RESEND_API_KEY);

/** Endereço de um domínio verificado na Resend. O de teste só entrega para a dona da conta. */
const OWN_ADDRESS = process.env.CONTACT_FROM_EMAIL;
const TEST_ADDRESS = "no-reply@resend.dev";

/** Entrega a mensagem do formulário. Lança erro se a Resend recusar. */
export async function sendContact(contact: ContactData, to: string) {
  const sentAt = new Date();
  // A Resend devolve a recusa em `error`, sem lançar exceção.
  const { error } = await resend.emails.send({
    from: `Portfólio Dryelle Ebelin <${OWN_ADDRESS ?? TEST_ADDRESS}>`,
    to,
    replyTo: contact.email,
    subject: `${contact.name}: ${contact.subject}`,
    html: contactEmailHtml(contact, sentAt),
    text: contactEmailText(contact, sentAt),
  });
  if (error) throw new Error(`${error.name}: ${error.message}`);
}

/**
 * Avisa quem escreveu que a mensagem chegou. Uma falha aqui só vai para o log, porque a mensagem
 * já foi entregue. A chave faz a Resend mandar no máximo um aviso por endereço a cada 24 horas.
 */
export async function sendConfirmation({ email, language }: ContactData, replyTo: string) {
  if (!OWN_ADDRESS) return;

  const address = email.toLowerCase();
  const { error } = await resend.emails.send(
    {
      from: `Dryelle Ebelin <${OWN_ADDRESS}>`,
      to: address,
      replyTo,
      headers: { "Auto-Submitted": "auto-replied" },
      ...confirmationEmail(language),
    },
    { idempotencyKey: `confirmacao/${createHash("sha256").update(address).digest("hex")}` },
  );
  // Mesmo endereço em outro idioma: o aviso de hoje já foi.
  if (error && error.name !== "invalid_idempotent_request") {
    console.error(`Erro ao enviar confirmação: ${error.name}`);
  }
}

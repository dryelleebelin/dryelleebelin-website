import "dotenv/config";
import { Router } from "express";
import { Resend } from "resend";
import { contactEmailHtml, contactEmailText } from "../templates/contactEmail";
import { parseContact } from "../utils/parseContact";
import { isOverLimit } from "../utils/rateLimit";

const router = Router();
const resend = new Resend(process.env.RESEND_API_KEY);

const CONTACT_TO = process.env.CONTACT_TO_EMAIL;
const CONTACT_FROM =
  process.env.CONTACT_FROM_EMAIL ??
  "Portfólio Dryelle Ebelin <no-reply@resend.dev>";

router.post("/", async (req, res) => {
  if (!CONTACT_TO) {
    console.error("CONTACT_TO_EMAIL não configurado.");
    return res.status(500).json({
      success: false,
      message: "Servidor de e-mail não configurado.",
    });
  }

  const contact = parseContact(req.body);
  if (typeof contact === "string") {
    return res.status(400).json({ success: false, message: contact });
  }

  if (isOverLimit(req)) {
    return res.status(429).json({
      success: false,
      message: "Muitos envios seguidos. Tente de novo em alguns minutos.",
    });
  }

  const sentAt = new Date();

  try {
    // A Resend devolve a recusa em `error`, sem lançar exceção.
    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: contact.email,
      subject: `${contact.name}: ${contact.subject}`,
      html: contactEmailHtml(contact, sentAt),
      text: contactEmailText(contact, sentAt),
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);

    return res.status(200).json({
      success: true,
      message: "Email enviado com sucesso!",
    });
  } catch (err) {
    console.error("Erro ao enviar e-mail:", err);
    return res.status(502).json({
      success: false,
      message: "Erro ao enviar e-mail.",
    });
  }
});

export default router;

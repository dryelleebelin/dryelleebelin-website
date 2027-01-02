import "dotenv/config";
import { Router } from "express";
import { parseContact } from "../utils/parseContact";
import { isOverLimit } from "../utils/rateLimit";
import { sendConfirmation, sendContact } from "../utils/sendEmails";

const router = Router();

const CONTACT_TO = process.env.CONTACT_TO_EMAIL;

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

  try {
    await sendContact(contact, CONTACT_TO);
  } catch (err) {
    console.error("Erro ao enviar e-mail:", err);
    return res.status(502).json({
      success: false,
      message: "Erro ao enviar e-mail.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Email enviado com sucesso!",
  });

  // Depois da resposta, para o visitante não esperar por um aviso que não muda o resultado.
  await sendConfirmation(contact, CONTACT_TO);
});

export default router;

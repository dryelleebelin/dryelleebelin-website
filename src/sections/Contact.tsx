import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import LinkList from "../components/LinkList";
import { socials } from "../data/socials";
import type { Lang } from "../i18n/types";
import { useLanguage } from "../i18n/useLanguage";
import { t } from "../i18n/translations";
import { api } from "../utils/api";

const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 2500;
const EMPTY = { name: "", subject: "", message: "", email: "" };

type Field = keyof typeof EMPTY;
type Status = keyof typeof t.contact.status;

const FIELDS = Object.keys(EMPTY) as Field[];
const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/** Tenta de novo quando o servidor não responde, porque ele pode estar acordando. */
async function send(values: typeof EMPTY & { language: Lang }, retriesLeft = MAX_RETRIES): Promise<Status> {
  try {
    await api.post("/contact", values);
    return "success";
  } catch (err) {
    const response = (err as { response?: { status: number } }).response;
    if (response) return response.status === 429 ? "errorLimit" : "errorRequest";
    if (retriesLeft === 0) return "errorNetwork";
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    return send(values, retriesLeft - 1);
  }
}

export default function Contact() {
  const { lang, t: tr } = useLanguage();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState<Status | null>(null);
  const [invalid, setInvalid] = useState<Field[]>([]);
  const [sending, setSending] = useState(false);

  function reject(fields: Field[], reason: Status) {
    setInvalid(fields);
    setStatus(reason);
    (form.current?.elements.namedItem(fields[0]) as HTMLElement | null)?.focus();
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;

    const missing = FIELDS.filter((field) => !values[field].trim());
    if (missing.length > 0) return reject(missing, "allFields");
    if (!isValidEmail(values.email.trim())) return reject(["email"], "invalidEmail");

    setInvalid([]);
    setStatus(null);
    setSending(true);
    const result = await send({ ...values, email: values.email.trim(), language: lang });
    setSending(false);
    setStatus(result);
    if (result === "success") setValues(EMPTY);
  }

  const field = (name: Field) => ({
    name,
    value: values[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [name]: e.target.value }));
      setInvalid((current) => current.filter((item) => item !== name));
    },
    placeholder: tr(t.contact.placeholders[name]),
    "aria-label": tr(t.contact.fields[name]),
    "aria-invalid": invalid.includes(name),
    required: true,
  });
  const sentence = tr(t.contact.sentence);

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{tr(t.headings.contact)}</h2>
      <p className="contact-intro">{tr(t.contact.intro)}</p>
      <form ref={form} onSubmit={handleSubmit} noValidate>
        {sentence.name} <input {...field("name")} type="text" autoComplete="name" maxLength={50} />{" "}
        {sentence.subject} <input {...field("subject")} type="text" autoComplete="off" maxLength={80} />.{" "}
        {sentence.message} <textarea {...field("message")} rows={1} maxLength={5000} /> {sentence.email}{" "}
        <input {...field("email")} type="email" autoComplete="email" />.
        <div className="contact-actions">
          <button type="submit" disabled={sending}>
            {tr(sending ? t.contact.sending : t.contact.submit)}
          </button>
          <LinkList links={socials} />
          <p role="status">{status && tr(t.contact.status[status])}</p>
        </div>
      </form>
    </section>
  );
}

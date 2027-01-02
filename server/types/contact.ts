export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Idioma em que a pessoa estava usando o site. */
  language: "pt" | "en";
}

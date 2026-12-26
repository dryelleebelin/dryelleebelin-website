import { useEffect } from "react";
import Header from "./components/Header";
import Stage from "./components/Stage";
import { useLanguage } from "./i18n/useLanguage";
import { t } from "./i18n/translations";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Experiences from "./sections/Experiences";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import { api } from "./utils/api";

export default function App() {
  const { t: tr } = useLanguage();

  // Aba do navegador acompanha o idioma escolhido.
  useEffect(() => {
    document.title = tr(t.meta.title);
    document.querySelector('meta[name="description"]')?.setAttribute("content", tr(t.meta.description));
  }, [tr]);

  // Acorda o servidor do formulário, que dorme quando fica sem uso.
  useEffect(() => {
    api.get("/ping").catch(() => {});
  }, []);

  return (
    <>
      <a href="#about" className="skip-link">
        {tr(t.nav.skip)}
      </a>
      <Header />
      <main id="main-content">
        <section id="home" data-scene="site" aria-label={tr(t.hero.ariaLabel)} />
        <About />
        <Skills />
        <Experiences />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Stage />
    </>
  );
}

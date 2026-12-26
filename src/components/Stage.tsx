import { useLayoutEffect, useRef } from "react";
import { skills } from "../data/skills";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useLanguage } from "../i18n/useLanguage";
import { createStage, type Stage as StageApi } from "../stage/stage";

/** Camada fixa com o fundo e a interface. Vem depois do conteúdo para já encontrá-lo montado. */
export default function Stage() {
  const { lang, t: tr } = useLanguage();
  const reduced = useReducedMotion();
  const stage = useRef<StageApi | null>(null);
  const titles = skills.map((group) => tr(group.title));
  const latest = useRef({ lang, titles });

  useLayoutEffect(() => {
    latest.current = { lang, titles };
    stage.current?.setLanguage(lang, titles);
  });

  useLayoutEffect(() => {
    const api = createStage(latest.current.lang, latest.current.titles, reduced);
    stage.current = api;
    return () => {
      stage.current = null;
      api.destroy();
    };
  }, [reduced]);

  return (
    <>
      <div id="stage" aria-hidden="true">
        <canvas id="stage-canvas" />
        <div id="shade-left" className="stage-shade" />
        <div id="shade-right" className="stage-shade" />
        <div id="stage-dim" className="stage-shade" />
        <div id="rig" />
      </div>
      <div id="veil" aria-hidden="true" />
    </>
  );
}

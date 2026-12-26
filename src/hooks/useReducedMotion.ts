import { useSyncExternalStore } from "react";

const query = window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(onChange: () => void) {
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Acompanha a preferência "reduzir movimento" do sistema. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => query.matches);
}

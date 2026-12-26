export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Suaviza o começo e o fim de um progresso de 0 a 1. */
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const isSmall = () => window.innerWidth <= 820;

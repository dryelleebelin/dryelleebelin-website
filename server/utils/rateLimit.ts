import type { Request } from "express";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_SENDS = 5;

const sends = new Map<string, number[]>();

/** O Render fica atrás da Cloudflare, que informa o endereço de quem enviou neste cabeçalho. */
const visitor = (req: Request) => req.get("cf-connecting-ip") ?? req.ip ?? "desconhecido";

/** Conta um envio e diz se a pessoa passou do limite. A contagem fica só na memória e some ao reiniciar. */
export function isOverLimit(req: Request, now = Date.now()) {
  for (const [key, times] of sends) {
    const recent = times.filter((time) => now - time < WINDOW_MS);
    if (recent.length > 0) sends.set(key, recent);
    else sends.delete(key);
  }

  const key = visitor(req);
  const times = sends.get(key) ?? [];
  if (times.length >= MAX_SENDS) return true;
  sends.set(key, [...times, now]);
  return false;
}

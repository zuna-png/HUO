// Verificación de Cloudflare Turnstile en el servidor.
import { esProduccion } from "@/lib/entorno";

const URL_VERIFICACION = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type ResultadoTurnstile = "ok" | "rechazado" | "sin-servicio";

export async function verificarTurnstile(token: string, ip: string | null): Promise<ResultadoTurnstile> {
  const secreto = process.env.TURNSTILE_SECRET_KEY;
  if (!secreto) {
    if (esProduccion()) {
      console.error("[turnstile] TURNSTILE_SECRET_KEY no configurada en producción; solicitud rechazada con 503");
      return "sin-servicio";
    }
    console.warn("[turnstile] TURNSTILE_SECRET_KEY no configurada; se omite la verificación (fuera de producción)");
    return "ok";
  }
  if (!token || token.length > 2048) return "rechazado";
  try {
    const datos = new URLSearchParams({ secret: secreto, response: token });
    if (ip) datos.set("remoteip", ip);
    const res = await fetch(URL_VERIFICACION, { method: "POST", body: datos, signal: AbortSignal.timeout(5000) });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true ? "ok" : "rechazado";
  } catch (err) {
    console.error("[turnstile] error al verificar:", err instanceof Error ? err.name : "error");
    return "rechazado";
  }
}

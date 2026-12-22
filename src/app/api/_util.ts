import { NextResponse } from "next/server";

// Comprobaciones comunes de las rutas de formularios (no es una ruta).

const MAX_BYTES = 20 * 1024;

export const rechazo = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

/** Devuelve una respuesta de rechazo (403, 415, 413) o null si la petición puede continuar. */
export function rechazar(req: Request): NextResponse | null {
  // Cross-site: se rechaza si el encabezado existe y no es del mismo origen; si falta (curl) se permite.
  const sfs = req.headers.get("sec-fetch-site");
  if (sfs && sfs !== "same-origin" && sfs !== "none") return rechazo("Origen no permitido.", 403);
  const origin = req.headers.get("origin");
  if (origin) {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    let ok = false;
    try {
      ok = !!host && new URL(origin).host === host;
    } catch {}
    if (!ok) return rechazo("Origen no permitido.", 403);
  }
  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json"))
    return rechazo("Tipo de contenido no admitido.", 415);
  const largo = Number(req.headers.get("content-length"));
  if (Number.isFinite(largo) && largo > MAX_BYTES) return rechazo("Solicitud demasiado grande.", 413);
  return null;
}

/**
 * Lee el cuerpo JSON con tope de tamaño. Devuelve el objeto o una respuesta de error.
 * Solo conserva texto y booleanos; cualquier otro tipo se trata como vacío.
 */
export async function leerCuerpo(req: Request): Promise<Record<string, string | boolean> | NextResponse> {
  let texto = "";
  if (req.body) {
    const reader = req.body.getReader();
    const dec = new TextDecoder();
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        await reader.cancel().catch(() => {});
        return rechazo("Solicitud demasiado grande.", 413);
      }
      texto += dec.decode(value, { stream: true });
    }
    texto += dec.decode();
  }
  let body: unknown;
  try {
    body = JSON.parse(texto);
  } catch {
    return rechazo("Solicitud inválida.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return rechazo("Solicitud inválida.", 400);
  return Object.fromEntries(
    Object.entries(body).map(([k, v]) => [k, typeof v === "string" || typeof v === "boolean" ? v : ""]),
  );
}

/**
 * IP del visitante. Toma el último valor de x-forwarded-for, el que añade el proxy del hosting;
 * los anteriores los puede escribir el propio cliente.
 */
export function ipCliente(req: Request): string | null {
  const ultima = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  return ultima || req.headers.get("x-real-ip");
}

// Límite en memoria: vale por proceso y se reinicia con el servidor.
const VENTANA_MS = 10 * 60 * 1000;
const MAX_ENVIOS = 5;
const MAX_IPS = 5000;
const envios = new Map<string, number[]>();

/** Registra un envío y devuelve true si esa IP ya agotó su cupo. */
export function excedeLimite(ip: string | null): boolean {
  const clave = ip ?? "sin-ip";
  const ahora = Date.now();
  const recientes = (envios.get(clave) ?? []).filter((t) => ahora - t < VENTANA_MS);
  if (recientes.length >= MAX_ENVIOS) return true;
  recientes.push(ahora);
  envios.delete(clave);
  envios.set(clave, recientes);
  // Tope de memoria: se descarta la IP con la actividad más antigua.
  if (envios.size > MAX_IPS) envios.delete(envios.keys().next().value!);
  return false;
}

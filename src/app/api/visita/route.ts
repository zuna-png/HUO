// Solicitud de visita al showroom: valida y crea un lead en Bitrix24.
import { NextResponse } from "next/server";
import { excedeLimite, ipCliente, leerCuerpo, rechazar, rechazo } from "../_util";
import { avisoBloqueaFormulario } from "@/lib/aviso";
import { crearLeadBitrix, type DatosLead } from "@/lib/bitrix";
import { esProduccion, sitioUrl } from "@/lib/entorno";
import { verificarTurnstile } from "@/lib/turnstile";
import { LIMITES_ORIGEN, LIMITES_VISITA, validarVisita } from "@/lib/visita";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SIN_SERVICIO = "Por ahora no podemos recibir su solicitud. Llámenos o escríbanos para agendar.";

/** Solo el origen http(s) del referente y nunca el del propio sitio. */
function origenExterno(referente: string, req: Request): string {
  const sinWww = (h: string) => h.replace(/^www\./, "");
  try {
    const u = new URL(referente);
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
    const propios = [new URL(sitioUrl()).hostname, host.split(":")[0]].map(sinWww);
    return (u.protocol === "http:" || u.protocol === "https:") && !propios.includes(sinWww(u.hostname)) ? u.origin : "";
  } catch {
    return "";
  }
}

export async function POST(req: Request) {
  const noAdmitida = rechazar(req);
  if (noAdmitida) return noAdmitida;
  // Sin aviso de privacidad completo no se recaban datos: se responde sin leer el cuerpo.
  if (avisoBloqueaFormulario()) return rechazo(SIN_SERVICIO, 503);
  const cuerpo = await leerCuerpo(req);
  if (cuerpo instanceof NextResponse) return cuerpo;

  // Trampa para bots: responde ok sin hacer nada.
  if (typeof cuerpo.web === "string" && cuerpo.web.trim() !== "") return NextResponse.json({ ok: true });

  const errores = validarVisita(cuerpo);
  const primero = Object.values(errores)[0];
  if (primero) return NextResponse.json({ ok: false, error: primero, errores }, { status: 400 });

  if (!process.env.B24_WEBHOOK_URL && esProduccion()) {
    console.error("[visita] B24_WEBHOOK_URL no configurado en producción; solicitud rechazada con 503, lead no creado");
    return rechazo(SIN_SERVICIO, 503);
  }

  const ip = ipCliente(req);
  if (excedeLimite(ip))
    return rechazo("Recibimos varios envíos seguidos. Espere unos minutos e intente de nuevo.", 429);

  const turnstile = await verificarTurnstile(typeof cuerpo.turnstile === "string" ? cuerpo.turnstile : "", ip);
  if (turnstile === "sin-servicio") return rechazo(SIN_SERVICIO, 503);
  if (turnstile === "rechazado")
    return rechazo("No pudimos confirmar que la solicitud la envía una persona. Recargue la página e intente de nuevo.", 403);

  // Los campos obligatorios ya pasaron la validación; los de origen son opcionales y se cortan a su límite.
  const datos: Record<string, string | boolean> = { consentimiento: true, web: "" };
  for (const [campo, max] of Object.entries({ ...LIMITES_VISITA, ...LIMITES_ORIGEN })) {
    const v = cuerpo[campo];
    datos[campo] = typeof v === "string" ? v.trim().slice(0, max) : "";
  }
  datos.referente = origenExterno(String(datos.referente), req);

  try {
    await crearLeadBitrix(datos as unknown as DatosLead);
  } catch (error) {
    console.error("[visita]", error instanceof Error ? error.message : "error");
    return rechazo("No pudimos registrar su solicitud. Intente de nuevo en unos minutos, o llámenos o escríbanos para agendar.", 502);
  }
  return NextResponse.json({ ok: true });
}

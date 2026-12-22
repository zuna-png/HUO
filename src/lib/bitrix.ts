// Alta del lead de visita en Bitrix24 (crm.lead.add) vía webhook entrante (B24_WEBHOOK_URL).
// Solo servidor. Sin la variable no envía nada: registra en consola con los datos personales ocultos.
import type { OrigenVisita, Visita } from "@/lib/visita";

export type DatosLead = Visita & OrigenVisita;

// Neutraliza el BBCode de Bitrix ("[url", "[b]"...), saltos de línea y caracteres de control.
function limpiar(v: string | undefined): string {
  return (v ?? "")
    .replace(/[\r\n\u2028\u2029]/g, " ")
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\[(?=\s*\/?\s*[a-z*])/gi, "[ ");
}

export function armarLead(d: DatosLead) {
  const responsable = Number(process.env.B24_RESPONSABLE_ID);
  const comentarios = [
    `Perfil: ${limpiar(d.perfil)}`,
    `Tipo de espacio: ${limpiar(d.espacio)}`,
    `Línea de interés: ${limpiar(d.linea)}`,
    `Fecha preferida: ${limpiar(d.fecha)}`,
    `Horario preferido: ${limpiar(d.horario)}`,
    d.referente && `Llegó desde: ${limpiar(d.referente)}`,
    `Aceptó el aviso de privacidad: sí (${new Date().toISOString()})`,
  ].filter(Boolean);
  const opcional = (v: string | undefined) => limpiar(v) || undefined;

  return {
    TITLE: `Web HUO visita: ${limpiar(d.nombre)}`,
    NAME: limpiar(d.nombre),
    COMPANY_TITLE: limpiar(d.empresa),
    PHONE: [{ VALUE: limpiar(d.telefono), VALUE_TYPE: "WORK" }],
    EMAIL: [{ VALUE: limpiar(d.correo), VALUE_TYPE: "WORK" }],
    ADDRESS_CITY: limpiar(d.ciudad),
    SOURCE_ID: "WEB",
    SOURCE_DESCRIPTION: `Web HUO: visita al showroom (${limpiar(d.pagina) || "/"})`,
    UTM_SOURCE: opcional(d.utm_source),
    UTM_MEDIUM: opcional(d.utm_medium),
    UTM_CAMPAIGN: opcional(d.utm_campaign),
    UTM_CONTENT: opcional(d.utm_content),
    UTM_TERM: opcional(d.utm_term),
    COMMENTS: comentarios.join("\n"),
    ...(Number.isInteger(responsable) && responsable > 0 ? { ASSIGNED_BY_ID: responsable } : {}),
  };
}

export async function crearLeadBitrix(datos: DatosLead): Promise<void> {
  const fields = armarLead(datos);
  const base = process.env.B24_WEBHOOK_URL;
  if (!base) {
    console.info("[visita] B24_WEBHOOK_URL no configurado; lead NO enviado:", {
      ...fields,
      TITLE: "Web HUO visita: ***",
      NAME: "***",
      COMPANY_TITLE: "***",
      PHONE: `***${datos.telefono.replace(/\D/g, "").slice(-2)}`,
      EMAIL: `***@${datos.correo.split("@")[1]}`,
    });
    return;
  }

  let res: Response;
  try {
    res = await fetch(base.replace(/\/?$/, "/") + "crm.lead.add.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields, params: { REGISTER_SONET_EVENT: "Y" } }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (err) {
    // No se propaga el mensaje original: puede incluir la URL del webhook.
    throw new Error(`crm.lead.add: sin conexión (${err instanceof Error ? err.name : "error"})`);
  }
  const json = (await res.json().catch(() => ({}))) as { result?: unknown; error?: string };
  if (!res.ok || json.error || !json.result) {
    throw new Error(`crm.lead.add: ${json.error ?? res.status}`);
  }
}

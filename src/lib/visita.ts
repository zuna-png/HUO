// Formulario de visita al showroom: tipos, opciones y validación compartida
// entre el formulario (cliente) y /api/visita (servidor). Sin dependencias de servidor.
import { esProduccion } from "@/lib/entorno";

export const PERFILES = [
  "Arquitecto(a)",
  "Interiorista",
  "Carpintero",
  "Constructora",
  "Proyecto residencial propio",
  "Otro",
] as const;

export const ESPACIOS = ["Residencial", "Oficinas", "Hotel", "Restaurante", "Salud", "Comercio", "Otro"] as const;

// Las seis líneas son [Ejemplo] hasta que el cliente las confirme (PLAN.md, sección 5).
export const LINEAS = [
  "Laminados decorativos",
  "Pisos de apariencia madera",
  "Superficies sólidas",
  "Herrajes y accesorios",
  "Iluminación integrada",
  "Carpintería fina",
  "Aún no lo sé",
] as const;

/** Líneas que el cliente ya confirmó. Hoy ninguna. */
export const LINEAS_CONFIRMADAS: ReadonlySet<(typeof LINEAS)[number]> = new Set<(typeof LINEAS)[number]>();

/** Opciones que se ofrecen y se aceptan: en producción, solo las confirmadas y "Aún no lo sé". */
export function lineasVisibles(): readonly (typeof LINEAS)[number][] {
  if (!esProduccion()) return LINEAS;
  return LINEAS.filter((l) => l === "Aún no lo sé" || LINEAS_CONFIRMADAS.has(l));
}

export const HORARIOS = ["Por la mañana", "Por la tarde"] as const;

export type Visita = {
  nombre: string;
  empresa: string;
  telefono: string;
  correo: string;
  ciudad: string;
  perfil: string;
  espacio: string;
  linea: string;
  fecha: string; // AAAA-MM-DD
  horario: string;
  consentimiento: boolean;
  web: string; // trampa para bots: debe ir vacío
};

/** Campos ocultos opcionales que acompañan el envío. */
export type OrigenVisita = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  pagina?: string;
  referente?: string;
  turnstile?: string; // token de Cloudflare Turnstile
};

/** Largo máximo por campo (maxLength en el formulario y tope en el servidor). */
export const LIMITES_VISITA = {
  nombre: 120,
  empresa: 120,
  telefono: 30,
  correo: 120,
  ciudad: 80,
  perfil: 40,
  espacio: 40,
  linea: 40,
  fecha: 10,
  horario: 20,
} as const;

export const LIMITES_ORIGEN = {
  utm_source: 100,
  utm_medium: 100,
  utm_campaign: 150,
  utm_content: 150,
  utm_term: 150,
  pagina: 200,
  referente: 300,
} as const;

export type ErroresVisita = Partial<Record<keyof Visita, string>>;

/** Primera fecha elegible (mañana, hora de Guadalajara) en AAAA-MM-DD. Sirve para el atributo min. */
export function fechaMinima(ahora: Date = new Date()): string {
  const hoy = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(ahora);
  const d = new Date(`${hoy}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** true si es una fecha real del calendario en formato AAAA-MM-DD. */
function esFecha(v: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

/** Devuelve un mensaje por cada campo inválido; objeto vacío si todo está correcto. */
export function validarVisita(datos: Partial<Record<keyof Visita, unknown>>): ErroresVisita {
  const e: ErroresVisita = {};
  const t = (c: keyof typeof LIMITES_VISITA) => {
    const v = datos[c];
    return typeof v === "string" ? v.trim() : "";
  };
  const enLista = (lista: readonly string[], v: string) => lista.includes(v);

  if (t("nombre").length < 2) e.nombre = "Escriba su nombre completo.";
  if (t("empresa").length < 2) e.empresa = "Escriba su empresa u organización. Si el proyecto es personal, escriba Particular.";
  if (!/^[\d\s()+.-]+$/.test(t("telefono")) || t("telefono").replace(/\D/g, "").length < 10)
    e.telefono = "Escriba un teléfono de al menos 10 dígitos.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t("correo"))) e.correo = "Escriba un correo válido.";
  if (t("ciudad").length < 2) e.ciudad = "Escriba su ciudad.";
  if (!enLista(PERFILES, t("perfil"))) e.perfil = "Elija su perfil.";
  if (!enLista(ESPACIOS, t("espacio"))) e.espacio = "Elija el tipo de espacio.";
  if (!enLista(lineasVisibles(), t("linea"))) e.linea = "Elija la línea de interés.";
  if (!esFecha(t("fecha")) || t("fecha") < fechaMinima()) e.fecha = "Elija una fecha a partir de mañana.";
  if (!enLista(HORARIOS, t("horario"))) e.horario = "Elija un horario preferido.";
  if (datos.consentimiento !== true) e.consentimiento = "Acepte el aviso de privacidad para continuar.";

  for (const [campo, max] of Object.entries(LIMITES_VISITA) as [keyof typeof LIMITES_VISITA, number][]) {
    if (!e[campo] && t(campo).length > max) e[campo] = `Use como máximo ${max} caracteres.`;
  }
  return e;
}

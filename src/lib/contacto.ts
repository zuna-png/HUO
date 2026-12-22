// Única fuente de los datos de marca y contacto.
// ejemplo: true = sin confirmar por el cliente. En producción no se muestra; en vista previa
// se muestra con PastillaEjemplo. Al confirmar un dato: poner el valor real y ejemplo: false.
import { esProduccion } from "@/lib/entorno";

export type Dato = { valor: string; ejemplo: boolean };

export const marca: Dato = { valor: "HUO", ejemplo: false };
export const direccion: Dato = { valor: "Av. Niños Héroes 1880, Col. Americana, 44160 Guadalajara, Jalisco", ejemplo: true };
// Confirmado por el usuario el 22-dic: se usa el del sitio actual mientras el cliente no indique otro.
export const telefono: Dato = { valor: "(33) 3812 2444", ejemplo: false };
export const correo: Dato = { valor: "contacto@huosoluciones.com", ejemplo: false };
/** Solo dígitos con lada de país, como lo pide wa.me. Vacío mientras no haya número de HUO. */
export const whatsapp: Dato = { valor: "", ejemplo: true };
export const horario: Dato = { valor: "Lunes a viernes, por definir", ejemplo: true };

/** Textos que sustituyen en producción a un dato sin confirmar. */
export const ALTERNOS = {
  direccion: "Showroom en Guadalajara",
  horario: "Atención previa cita.",
};

/** Promesa literal del manual (decisión D4 abierta). */
export const PROMESA = "Inspirar tus espacios, respaldar tu prestigio.";

export function mostrar(dato: Dato): boolean {
  return !(dato.ejemplo && esProduccion());
}

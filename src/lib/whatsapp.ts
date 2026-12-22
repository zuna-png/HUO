import { marca, mostrar, whatsapp } from "@/lib/contacto";

export const MENSAJES = {
  general: `Hola, me gustaría agendar una visita de diseño en el showroom de ${marca.valor}.`,
  linea: (linea: string) => `Hola, me gustaría ver ${linea} en el showroom de ${marca.valor}.`,
  trasFormulario: (nombre: string, fecha: string, horario: string) =>
    `Hola, soy ${nombre}. Acabo de solicitar una visita al showroom de ${marca.valor} para el ${fecha}, ${horario}.`,
};

/**
 * Enlace wa.me, o null si no debe mostrarse (producción sin número confirmado).
 * En vista previa sin número, wa.me abre el selector de contactos: no llega a nadie por error.
 */
export function enlaceWhatsApp(mensaje: string = MENSAJES.general): string | null {
  const numero = whatsapp.valor.replace(/\D/g, "");
  if (!mostrar(whatsapp) || (!numero && !whatsapp.ejemplo)) return null;
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

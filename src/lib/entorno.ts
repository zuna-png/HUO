// Única fuente de verdad del entorno del sitio. No depende de Vercel: el hosting define SITIO_URL.
// SITIO_URL se fija en el build (next.config.mjs la incrusta; cambiarla exige recompilar) y vale
// igual en servidor y navegador. Aquí no se leen secretos.
const DOMINIOS_PRODUCCION = ["huosoluciones.com", "www.huosoluciones.com"];
const URL_POR_DEFECTO = "https://www.huosoluciones.com";

function leerSitioUrl(): URL | null {
  const valor = process.env.SITIO_URL?.trim();
  if (!valor) return null;
  try {
    const url = new URL(valor);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}

/** URL pública del sitio, sin "/" final. Sin SITIO_URL válida usa https://www.huosoluciones.com. */
export function sitioUrl(): string {
  return leerSitioUrl()?.origin ?? URL_POR_DEFECTO;
}

/** true solo en build o servidor de producción con SITIO_URL en https://huosoluciones.com o https://www.huosoluciones.com. */
export function esProduccion(): boolean {
  const url = leerSitioUrl();
  return (
    process.env.NODE_ENV === "production" &&
    url !== null &&
    url.protocol === "https:" &&
    DOMINIOS_PRODUCCION.includes(url.hostname)
  );
}

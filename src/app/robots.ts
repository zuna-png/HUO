import type { MetadataRoute } from "next";
import { esProduccion, sitioUrl } from "@/lib/entorno";

// Bots de IA permitidos por decisión del usuario (21-dic). GPTBot también entrena modelos.
const BOTS_IA = ["OAI-SearchBot", "PerplexityBot", "ClaudeBot", "GPTBot"];

// Solo huosoluciones.com o www.huosoluciones.com (SITIO_URL) se indexa; previews y servidores de prueba quedan fuera. Se genera en el build.
export default function robots(): MetadataRoute.Robots {
  if (!esProduccion()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: BOTS_IA, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${sitioUrl()}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";

import { sitioUrl } from "@/lib/entorno";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Actualizar lastModified cuando cambie el contenido.
    { url: `${sitioUrl()}/`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 1 },
    // /aviso-de-privacidad: agregar cuando el aviso sea definitivo (hoy es borrador noindex).
  ];
}

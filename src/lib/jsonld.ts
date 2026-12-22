// JSON-LD (PLAN.md, sección 6.3). Solo datos confirmados: lo marcado ejemplo se omite.
import { PREGUNTAS } from "@/data/textos";
import { direccion, marca, mostrar, telefono, type Dato } from "@/lib/contacto";
import { sitioUrl } from "@/lib/entorno";

/** PLAN.md, sección 6.4. La usan los metadatos (layout) y el JSON-LD. */
export const DESCRIPCION =
  "Visite el showroom de HUO en Guadalajara: acabados y materiales de diseño para su proyecto, con taller propio de instalación. Agende su visita previa cita.";

const confirmado = (d: Dato) => mostrar(d) && !d.ejemplo && d.valor !== "";

const id = (ancla: string) => `${sitioUrl()}/#${ancla}`;

/** Grafo del sitio: negocio, sitio, servicio de visita y preguntas frecuentes. */
export function grafoSitio() {
  const url = `${sitioUrl()}/`;
  const preguntas = PREGUNTAS.lista.filter(({ respuesta }) => !respuesta.ejemplo);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": id("negocio"),
        name: marca.valor,
        url,
        description: DESCRIPCION,
        areaServed: { "@type": "City", name: "Guadalajara" },
        ...(confirmado(direccion) && { address: direccion.valor }),
        ...(confirmado(telefono) && { telephone: telefono.valor }),
        // openingHoursSpecification, geo, sameAs, logo y foundingDate: agregar cuando el cliente los confirme.
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        url,
        name: marca.valor,
        inLanguage: "es-MX",
        publisher: { "@id": id("negocio") },
      },
      {
        "@type": "Service",
        "@id": id("servicio-visita"),
        name: "Visita de diseño en showroom",
        provider: { "@id": id("negocio") },
      },
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        mainEntity: preguntas.map(({ pregunta, respuesta }) => ({
          "@type": "Question",
          name: pregunta,
          acceptedAnswer: { "@type": "Answer", text: respuesta.valor },
        })),
      },
    ],
  };
}

export function migaAviso() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${sitioUrl()}/aviso-de-privacidad#miga`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${sitioUrl()}/` },
      { "@type": "ListItem", position: 2, name: "Aviso de privacidad", item: `${sitioUrl()}/aviso-de-privacidad` },
    ],
  };
}

/** Para <script type="application/ld+json">: escapa "<" y así nada cierra la etiqueta. */
export function serializar(datos: object): string {
  return JSON.stringify(datos).replace(/</g, "\\u003c");
}

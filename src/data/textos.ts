// Textos v1 (PLAN.md, sección 5), copiados literalmente.
// ejemplo: true = sin confirmar. En producción se usa el alterno o se oculta (ver resolver()).
import { avisoBloqueaFormulario } from "@/lib/aviso";
import { marca, mostrar, type Dato } from "@/lib/contacto";
import { esProduccion } from "@/lib/entorno";
import { LINEAS, LINEAS_CONFIRMADAS } from "@/lib/visita";

export type Texto = Dato & { alterno?: string };

const firme = (valor: string): Texto => ({ valor, ejemplo: false });
const porConfirmar = (valor: string, alterno?: string): Texto => ({ valor, ejemplo: true, alterno });

/** Qué se pinta de un texto: null si no debe verse. pastilla = marcarlo como Ejemplo. */
export function resolver(t: Texto): { valor: string; pastilla: boolean } | null {
  if (mostrar(t)) return { valor: t.valor, pastilla: t.ejemplo };
  return t.alterno ? { valor: t.alterno, pastilla: false } : null;
}

export const CTA_VISITA = "Agende una visita de diseño previa cita";

export const INICIO = {
  titulo: "Un showroom en Guadalajara para ver su proyecto antes de construirlo.",
  entrada: `${marca.valor} es un showroom de acabados y materiales de diseño con taller propio de instalación. Visítenos previa cita para comparar vetas, texturas y detalles a tamaño real, acompañado por un asesor.`,
  anios: porConfirmar("Casi 100 años acompañando a quienes diseñan y construyen."),
  conocer: "Conozca el showroom",
};

export const SHOWROOM = {
  titulo: "¿Qué encontrará en el showroom?",
  entrada:
    "Un espacio para decidir con calma. La luz, la escala y el tacto cambian la forma de elegir un acabado, y aquí puede comprobarlos antes de especificar.",
  puntos: [
    { nombre: "Tablas de gran formato", ...porConfirmar("Aprecie la veta completa y el ritmo de cada diseño, no solo un recorte.") },
    { nombre: "Ambientes armados", ...porConfirmar("Vea cómo conviven madera, superficie, herraje e iluminación en un mismo mueble.") },
    { nombre: "Muestrarios físicos", ...porConfirmar("Compare tonos y texturas junto a las referencias de su proyecto.") },
    { nombre: "Asesoría personalizada", ...firme("Un especialista escucha su idea y le orienta en la especificación.") },
  ],
  visitaTitulo: "Cómo es la visita",
  pasos: [
    { nombre: avisoBloqueaFormulario() ? "Acuerde su fecha." : "Solicite su fecha.", texto: "Cuéntenos quién es usted y qué espacio está proyectando." },
    { nombre: `${marca.valor} le confirma.`, texto: "Un asesor acuerda con usted día y horario." },
    {
      nombre: "Recorra el showroom.",
      texto: "Llegue con planos, medidas o referencias; si es profesional, puede venir con su cliente.",
    },
  ],
  comoLlegar: "Cómo llegar",
};

type NombreLinea = Exclude<(typeof LINEAS)[number], "Aún no lo sé">;

const TEXTO_LINEA: Record<NombreLinea, string> = {
  "Laminados decorativos": "Color, textura y veta para muros, puertas y mobiliario, con buena resistencia al uso diario.",
  "Pisos de apariencia madera": "La calidez visual y táctil de la madera, pensada para el tránsito de una casa y de fácil cuidado.",
  "Superficies sólidas": "Cubiertas y piezas de presencia serena para cocinas, baños y recepciones.",
  "Herrajes y accesorios": "Correderas, bisagras y sistemas ocultos: el movimiento preciso que se siente al abrir y no necesita verse.",
  "Iluminación integrada": "Luz LED dentro del mueble para dibujar volúmenes, acompañar tareas y crear atmósfera.",
  "Carpintería fina": "Soluciones para piezas donde madera, superficie, herraje y luz deben resolverse juntos.",
};

export const LINEAS_SECCION = {
  titulo: `¿Qué puede resolver con ${marca.valor}?`,
  // En producción no se habla de herraje ni de luz mientras ninguna de esas dos líneas esté confirmada.
  entrada:
    esProduccion() && !LINEAS_CONFIRMADAS.has("Herrajes y accesorios") && !LINEAS_CONFIRMADAS.has("Iluminación integrada")
      ? "Cada proyecto es distinto. En la visita, un asesor revisa con usted qué acabados convienen a su espacio."
      : "Más que superficies: los materiales, el herraje y la luz que convierten un mueble en una pieza de diseño.",
  boton: "Ver esta línea en el showroom",
  lineas: LINEAS.filter((l): l is NombreLinea => l !== "Aún no lo sé").map((nombre) => ({
    nombre,
    valor: TEXTO_LINEA[nombre],
    ejemplo: !LINEAS_CONFIRMADAS.has(nombre),
  })),
};

export const TALLER = {
  titulo: "¿Quién instala su proyecto?",
  texto: `Un buen material necesita una buena mano. El taller propio de ${marca.valor} cuida que lo que usted eligió en el showroom se aplique como fue pensado, para que su diseño y su nombre queden respaldados.`,
  puntos: [
    firme("Un solo interlocutor, de la elección a la instalación."),
    firme("Criterio técnico desde la especificación."),
    porConfirmar("Garantía de producto e instalación según términos vigentes."),
  ],
};

export const NOSOTROS = {
  titulo: "Un legado que se reconoce en los detalles",
  historia: porConfirmar(
    "Huerta y Compañía acompaña desde hace casi un siglo a arquitectos, interioristas, carpinteros y familias.",
    `${marca.valor} acompaña a arquitectos, interioristas, carpinteros y familias en la elección de sus acabados.`,
  ),
  cierre:
    "Esa trayectoria se traduce en algo concreto: escuchar antes de recomendar, hablar con precisión técnica y recibir a cada visitante como anfitriones.",
  /** Cierre cuando la historia sale con el texto alterno (sin trayectoria que mencionar). */
  cierreAlterno:
    "Nuestra forma de trabajar: escuchar antes de recomendar, hablar con precisión técnica y recibir a cada visitante como anfitriones.",
};

export const PREGUNTAS = {
  // PLAN.md no trae H2 para esta sección; se usa su nombre del mapa 3.1.
  titulo: "Preguntas frecuentes",
  whatsapp: "Escríbanos por WhatsApp",
  lista: [
    {
      pregunta: "¿Necesito cita para visitar el showroom?",
      respuesta: firme("Sí. La cita nos permite preparar la visita y dedicarle atención personalizada."),
    },
    {
      pregunta: "¿Mi solicitud ya reserva la fecha?",
      respuesta: firme(
        avisoBloqueaFormulario()
          ? "No todavía. Usted acuerda fecha y horario con un asesor por teléfono o WhatsApp."
          : `No todavía. Usted propone fecha y horario, y ${marca.valor} se los confirma.`,
      ),
    },
    { pregunta: "¿Puedo asistir con mi cliente?", respuesta: porConfirmar("Sí. Indíquelo al confirmar su cita.") },
    {
      pregunta: "¿Qué conviene llevar?",
      respuesta: firme(
        "Planos, medidas, fotografías del espacio o referencias de estilo. Si aún no los tiene, también puede visitarnos.",
      ),
    },
    {
      pregunta: "¿Atienden proyectos residenciales particulares?",
      respuesta: porConfirmar("Sí, además de despachos, talleres y constructoras."),
    },
    {
      pregunta: "¿El sitio publica precios?",
      respuesta: firme("No. Cada proyecto se revisa según sus materiales y medidas; un asesor le explica los siguientes pasos."),
    },
  ],
};

export const VISITA = {
  titulo: CTA_VISITA,
  entrada: `Cuéntenos de su proyecto y ${avisoBloqueaFormulario() ? "acordemos" : "proponga"} una fecha. Un asesor de ${marca.valor} le confirmará la visita.`,
};

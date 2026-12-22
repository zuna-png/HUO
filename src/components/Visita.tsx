import Cta from "@/components/Cta";
import FormularioVisita from "@/components/FormularioVisita";
import { VISITA } from "@/data/textos";
import { avisoBloqueaFormulario } from "@/lib/aviso";
import { mostrar, telefono } from "@/lib/contacto";
import { MENSAJES, enlaceWhatsApp } from "@/lib/whatsapp";

/** Contacto que sustituye al formulario mientras el aviso de privacidad esté incompleto. */
function SinFormulario() {
  // Sin WhatsApp ni teléfono confirmados queda solo el texto: no hay forma de contacto
  // y el sitio NO SE PUBLICA así (PLAN.md 9.2).
  const wa = enlaceWhatsApp(MENSAJES.general);
  return (
    <>
      <p className="text-xl leading-relaxed">Agende su visita por teléfono o WhatsApp.</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
        {wa && <Cta href={wa}>Escribir por WhatsApp</Cta>}
        {mostrar(telefono) && (
          <Cta href={`tel:${telefono.valor.replace(/[^\d+]/g, "")}`} variante="enlace">
            Llamar al {telefono.valor}
          </Cta>
        )}
      </div>
    </>
  );
}

export default function Visita() {
  return (
    <section id="visita" aria-labelledby="visita-titulo" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-pagina gap-12 px-5 lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-20 lg:px-10">
        <div>
          <h2 id="visita-titulo" className="max-w-[14ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
            {VISITA.titulo}
          </h2>
          <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-grafito">{VISITA.entrada}</p>
        </div>
        <div className="min-w-0">
          {avisoBloqueaFormulario() ? <SinFormulario /> : <FormularioVisita />}
        </div>
      </div>
    </section>
  );
}

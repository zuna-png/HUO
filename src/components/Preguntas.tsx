import PastillaEjemplo from "@/components/PastillaEjemplo";
import { PREGUNTAS, resolver } from "@/data/textos";
import { whatsapp } from "@/lib/contacto";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export default function Preguntas() {
  const lista = PREGUNTAS.lista.flatMap(({ pregunta, respuesta }) => {
    const r = resolver(respuesta);
    return r ? [{ pregunta, ...r }] : [];
  });
  const wa = enlaceWhatsApp();

  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="bg-humo py-20 lg:py-28">
      <div className="mx-auto grid max-w-pagina gap-10 px-5 lg:grid-cols-[4fr_7fr] lg:items-start lg:gap-20 lg:px-10">
        <div>
          <h2 id="preguntas-titulo" className="text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
            {PREGUNTAS.titulo}
          </h2>
          {wa && (
            <p className="mt-6">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded font-medium text-rojo-accion underline hover:decoration-2">
                {PREGUNTAS.whatsapp}
              </a>
              {whatsapp.ejemplo && <PastillaEjemplo />}
            </p>
          )}
        </div>
        <div className="border-t border-gris/50">
          {lista.map((item) => (
            <details key={item.pregunta} className="group border-b border-gris/50">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 rounded py-5 font-display text-[1.375rem] leading-snug hover:text-rojo-accion lg:text-2xl [&::-webkit-details-marker]:hidden">
                {item.pregunta}
                {/* Signo más; la barra vertical se oculta al abrir. */}
                <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-rojo">
                  <span className="absolute left-0 top-[7px] h-0.5 w-4 bg-current" />
                  <span className="absolute left-[7px] top-0 h-4 w-0.5 bg-current group-open:hidden" />
                </span>
              </summary>
              <p className="pb-6">
                {item.valor}
                {item.pastilla && <PastillaEjemplo />}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

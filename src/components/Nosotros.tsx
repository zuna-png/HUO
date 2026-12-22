import PastillaEjemplo from "@/components/PastillaEjemplo";
import { NOSOTROS, resolver } from "@/data/textos";
import { mostrar } from "@/lib/contacto";

export default function Nosotros() {
  const historia = resolver(NOSOTROS.historia);

  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="py-24 lg:py-36">
      <div className="mx-auto max-w-pagina px-5 lg:px-10">
        <h2 id="nosotros-titulo" className="max-w-[18ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
          {NOSOTROS.titulo}
        </h2>
        <div className="mt-12 lg:ml-[33%]">
          {historia && (
            <p className="max-w-[30ch] font-display text-[1.75rem] leading-[1.35] lg:text-[2.5rem] lg:leading-[1.3]">
              {historia.valor}
              {historia.pastilla && <PastillaEjemplo />}
            </p>
          )}
          <p className="mt-8 max-w-[52ch] text-grafito">{mostrar(NOSOTROS.historia) ? NOSOTROS.cierre : NOSOTROS.cierreAlterno}</p>
        </div>
      </div>
    </section>
  );
}

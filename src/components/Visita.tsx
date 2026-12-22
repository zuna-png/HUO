import FormularioVisita from "@/components/FormularioVisita";
import { VISITA } from "@/data/textos";

export default function Visita() {
  return (
    <section id="visita" aria-labelledby="visita-titulo" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-pagina gap-12 px-5 lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-20 lg:px-10">
        <div>
          <h2 id="visita-titulo" className="max-w-[14ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
            {VISITA.titulo}
          </h2>
          <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-tabaco">{VISITA.entrada}</p>
        </div>
        <div className="min-w-0">
          <FormularioVisita />
        </div>
      </div>
    </section>
  );
}

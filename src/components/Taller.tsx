import Cta from "@/components/Cta";
import { Tabla } from "@/components/Hero";
import PastillaEjemplo from "@/components/PastillaEjemplo";
import { CTA_VISITA, TALLER, resolver } from "@/data/textos";
import { esProduccion } from "@/lib/entorno";

export default function Taller() {
  const puntos = TALLER.puntos.flatMap((p) => resolver(p) ?? []);
  const preview = !esProduccion();

  return (
    <section id="taller" aria-labelledby="taller-titulo" className="bg-cantera py-20 lg:py-28">
      <div className={`mx-auto grid max-w-pagina gap-12 px-5 lg:px-10 ${preview ? "lg:grid-cols-[3fr_8fr] lg:items-center lg:gap-24" : "lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-24 lg:gap-y-10"}`}>
        {preview && <Tabla material="nogal" necesita="instalación en obra y detalle de herraje" className="order-last w-2/3 max-w-xs lg:order-none lg:w-full" />}
        {/* En móvil la lista va antes del botón; en producción, desde lg pasa a la segunda columna. */}
        <div className={preview ? "" : "lg:contents"}>
          <div>
            <h2 id="taller-titulo" className="max-w-[14ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
              {TALLER.titulo}
            </h2>
            <p className="mt-6 max-w-[54ch] text-xl leading-relaxed">{TALLER.texto}</p>
          </div>
          <Puntos puntos={puntos} className={preview ? "" : "lg:col-start-2 lg:row-span-2 lg:row-start-1"} />
          <Cta href="/#visita" className={`mt-10 ${preview ? "" : "lg:col-start-1 lg:mt-0 lg:self-start lg:justify-self-start"}`}>
            {CTA_VISITA}
          </Cta>
        </div>
      </div>
    </section>
  );
}

function Puntos({ puntos, className }: { puntos: { valor: string; pastilla: boolean }[]; className: string }) {
  return (
    <ul className={`mt-10 self-end border-t border-nogal/25 ${className}`}>
      {puntos.map((p) => (
        <li key={p.valor} className="border-b border-nogal/25 py-5 font-display text-2xl leading-snug">
          {p.valor}
          {p.pastilla && <PastillaEjemplo />}
        </li>
      ))}
    </ul>
  );
}

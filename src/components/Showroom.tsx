import Cta from "@/components/Cta";
import { Tabla } from "@/components/Hero";
import PastillaEjemplo from "@/components/PastillaEjemplo";
import { CTA_VISITA, SHOWROOM, resolver } from "@/data/textos";
import { ALTERNOS, direccion, horario, mostrar } from "@/lib/contacto";
import { esProduccion } from "@/lib/entorno";

export default function Showroom() {
  const puntos = SHOWROOM.puntos.flatMap((p) => {
    const texto = resolver(p);
    return texto ? [{ nombre: p.nombre, ...texto }] : [];
  });
  const hayDireccion = mostrar(direccion);
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion.valor)}`;

  return (
    <section id="showroom" aria-labelledby="showroom-titulo" className="py-20 lg:py-28">
      <div className="mx-auto max-w-pagina px-5 lg:px-10">
        <div className={`grid gap-12 ${esProduccion() ? "" : "lg:grid-cols-[8fr_3fr] lg:gap-20"}`}>
          <div>
            <h2 id="showroom-titulo" className="max-w-[16ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
              {SHOWROOM.titulo}
            </h2>
            <p className="mt-6 max-w-[54ch] text-xl leading-relaxed text-tabaco">{SHOWROOM.entrada}</p>
            <ul className="mt-10 border-t border-nogal/20">
              {puntos.map((p) => (
                <li key={p.nombre} className="grid gap-x-8 gap-y-1 border-b border-nogal/20 py-5 md:grid-cols-[2fr_3fr]">
                  <strong className="font-display text-2xl font-normal leading-tight">{p.nombre}</strong>
                  <p>
                    {p.valor}
                    {p.pastilla && <PastillaEjemplo />}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <Tabla material="madera" necesita="ambiente armado del showroom" className="w-2/3 max-w-xs lg:w-full lg:self-end" />
        </div>

        <h3 className="mt-20 text-3xl lg:mt-24 lg:text-4xl">{SHOWROOM.visitaTitulo}</h3>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {SHOWROOM.pasos.map((paso, i) => (
            <li key={paso.nombre} className="border-t-2 border-bronce pt-5">
              <span aria-hidden="true" className="font-display text-5xl leading-none text-bronce">
                {i + 1}
              </span>
              <p className="mt-4">
                <strong className="block font-display text-2xl font-normal leading-snug">{paso.nombre}</strong>
                <span className="mt-2 block">{paso.texto}</span>
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-8 rounded bg-cantera px-6 py-8 lg:grid-cols-[3fr_2fr] lg:items-end lg:px-12 lg:py-12">
          <div>
            <address className="max-w-[28ch] font-display text-3xl not-italic leading-snug lg:text-4xl">
              {hayDireccion ? direccion.valor : "En Guadalajara, previa cita"}
              {hayDireccion && direccion.ejemplo && <PastillaEjemplo />}
            </address>
            {/* Sin dirección, el texto de respaldo ya dice "previa cita": no se repite. */}
            {(hayDireccion || mostrar(horario)) && (
              <p className="mt-4">
                {mostrar(horario) ? horario.valor : ALTERNOS.horario}
                {mostrar(horario) && horario.ejemplo && <PastillaEjemplo />}
              </p>
            )}
          </div>
          <div className="flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
            <Cta href="/#visita">{CTA_VISITA}</Cta>
            {hayDireccion && (
              <a href={mapa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded font-medium text-bronce underline hover:decoration-2">
                {SHOWROOM.comoLlegar}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

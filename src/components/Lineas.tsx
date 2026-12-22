import Cta from "@/components/Cta";
import LineaRoja from "@/components/LineaRoja";
import PastillaEjemplo from "@/components/PastillaEjemplo";
import { CTA_VISITA, LINEAS_SECCION, resolver } from "@/data/textos";
import { esProduccion } from "@/lib/entorno";

type Nombre = (typeof LINEAS_SECCION.lineas)[number]["nombre"];

const rango = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Muestra de material dibujada: una distinta por línea. No sustituye a la fotografía. */
const MUESTRAS: Record<Nombre, { fondo: string; trazo: string; dibujo: React.ReactNode }> = {
  "Laminados decorativos": {
    fondo: "bg-grafito",
    trazo: "text-negro",
    dibujo: rango(9).map((i) => (
      <path key={i} d={`M0 ${6 + i * 9}C60 ${i * 9 - 4} 100 ${18 + i * 9} 170 ${8 + i * 9}S270 ${i * 9} 320 ${10 + i * 9}`} strokeWidth={i % 3 === 0 ? 3 : 1} opacity={i % 2 ? 0.4 : 0.7} />
    )),
  },
  "Pisos de apariencia madera": {
    fondo: "bg-gris",
    trazo: "text-negro",
    dibujo: (
      <>
        <path d="M0 27H320M0 53H320M90 0V27M230 0V27M150 27V53M60 53V80M250 53V80" strokeWidth="2" />
        <path d="M8 13H70M110 16H200M20 40H120M180 38H290M90 66H210M268 68H312" strokeWidth="1" opacity="0.5" />
      </>
    ),
  },
  "Superficies sólidas": {
    fondo: "bg-humo",
    trazo: "text-grafito",
    dibujo: rango(90).map((i) => <circle key={i} cx={(i * 67) % 317} cy={(i * 29) % 77} r={i % 7 === 0 ? 1.8 : 0.8} fill="currentColor" stroke="none" />),
  },
  "Herrajes y accesorios": {
    fondo: "bg-grafito",
    trazo: "text-blanco",
    dibujo: (
      <>
        <path d="M24 28H296M24 52H296M96 40H224" strokeWidth="2" />
        {[40, 72, 248, 280].map((x) => (
          <circle key={x} cx={x} cy="40" r="6" strokeWidth="1.5" />
        ))}
      </>
    ),
  },
  "Iluminación integrada": {
    fondo: "bg-negro border border-gris/60",
    trazo: "text-blanco",
    dibujo: (
      <>
        <path d="M24 30H296" strokeWidth="3" />
        {[1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${24 + i * 6} ${30 + i * 9}H${296 - i * 6}`} strokeWidth="6" opacity={0.3 - i * 0.06} />
        ))}
      </>
    ),
  },
  "Carpintería fina": {
    fondo: "bg-gris",
    trazo: "text-blanco",
    dibujo: (
      <>
        <path d="M0 24H140L124 40H172L156 56H320" strokeWidth="2" />
        <path d="M12 10H150M30 70H130M190 14H300M200 36H312" strokeWidth="1" opacity="0.45" />
      </>
    ),
  },
};

export default function Lineas() {
  const lineas = LINEAS_SECCION.lineas.flatMap((l) => {
    const texto = resolver(l);
    return texto ? [{ nombre: l.nombre, ...texto }] : [];
  });
  const preview = !esProduccion();

  return (
    <section id="lineas" aria-labelledby="lineas-titulo" className="sobre-negro py-20 lg:py-28">
      <div className="mx-auto max-w-pagina px-5 lg:px-10">
        <h2 id="lineas-titulo" className="max-w-[16ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.1]">
          {LINEAS_SECCION.titulo}
        </h2>
        <p className="mt-6 max-w-[54ch] text-xl leading-relaxed text-blanco">{LINEAS_SECCION.entrada}</p>

        {lineas.length === 0 ? (
          <Cta href="/#visita" sobre="negro" className="mt-10">
            {CTA_VISITA}
          </Cta>
        ) : (
          <ul className="mt-12 border-t border-gris/40">
            {lineas.map((l) => {
              const muestra = MUESTRAS[l.nombre];
              return (
                <li key={l.nombre} className="group relative grid gap-x-10 gap-y-4 border-b border-gris/40 py-8 lg:grid-cols-[5fr_4fr_3fr] lg:items-center">
                  <h3 className="max-w-[14ch] text-[2rem] leading-[1.1] group-focus-within:text-rojo group-hover:text-rojo lg:text-[2.75rem]">
                    {l.nombre}
                  </h3>
                  <div>
                    <p className="max-w-[46ch]">
                      {l.valor}
                      {l.pastilla && <PastillaEjemplo />}
                    </p>
                    <Cta href={`/?linea=${encodeURIComponent(l.nombre)}#visita`} sobre="negro" variante="enlace" className="mt-2">
                      {LINEAS_SECCION.boton}
                    </Cta>
                  </div>
                  {preview && (
                    <figure>
                      <div className={`h-20 overflow-hidden rounded lg:h-28 ${muestra.fondo} ${muestra.trazo}`}>
                        <svg aria-hidden="true" viewBox="0 0 320 80" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" className="h-full w-full">
                          {muestra.dibujo}
                        </svg>
                      </div>
                      <figcaption className="mt-2 text-xs text-blanco">Foto pendiente: muestra de {l.nombre.toLowerCase()}</figcaption>
                    </figure>
                  )}
                  {/* Línea roja solo en la fila activa. */}
                  <LineaRoja className="pointer-events-none absolute inset-x-0 -bottom-px opacity-0 !animate-none group-focus-within:opacity-100 group-hover:opacity-100" />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

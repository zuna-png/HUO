import CantoLuz from "@/components/CantoLuz";
import Cta from "@/components/Cta";
import PastillaEjemplo from "@/components/PastillaEjemplo";
import { CTA_VISITA, INICIO, resolver } from "@/data/textos";
import { PROMESA } from "@/lib/contacto";
import { esProduccion } from "@/lib/entorno";

type Material = "madera" | "piedra" | "nogal";

const MATERIALES: Record<Material, { fondo: string; veta: string; brillo: string }> = {
  madera: { fondo: "bg-bronce", veta: "text-nogal", brillo: "text-laton" },
  piedra: { fondo: "bg-cantera", veta: "text-tabaco", brillo: "text-bronce" },
  nogal: { fondo: "bg-tabaco", veta: "text-nogal", brillo: "text-cantera" },
};

/** Veta de tabla: líneas que ondulan y rodean un nudo. Determinista. */
function vetaMadera(fase: number, nudoX: number, nudoY: number): string[] {
  return Array.from({ length: 24 }, (_, i) => {
    const base = -20 + i * 10.5 + Math.sin(i * 2.7 + fase) * 4;
    const puntos: string[] = [];
    for (let y = -10; y <= 510; y += 10) {
      const dx = base - nudoX;
      const rodeo = ((dx >= 0 ? 1 : -1) * 34 * Math.exp(-(((y - nudoY) / 85) ** 2))) / (1 + (dx / 45) ** 2);
      const x = base + Math.sin(y / 95 + fase + i * 0.17) * 9 + Math.sin(y / 37 + i) * 1.6 + rodeo;
      puntos.push(`${x.toFixed(1)} ${y}`);
    }
    return `M${puntos.join("L")}`;
  });
}

const VETA_PIEDRA = [
  "M-10 60L34 92L52 134L96 160L112 214L160 252L172 300L214 336",
  "M52 134L40 190L58 236L48 290",
  "M112 214L150 196L166 150L214 118",
  "M-10 330L30 352L44 398L90 432L104 510",
  "M44 398L12 440L18 510",
  "M160 252L128 310L140 372L118 420",
];

/**
 * Tabla en proporción de gran formato mientras llega la fotografía real.
 * Solo existe en vista previa: en producción no se pinta.
 */
export function Tabla({ material, necesita, className = "" }: { material: Material; necesita: string; className?: string }) {
  if (esProduccion()) return null;
  const { fondo, veta, brillo } = MATERIALES[material];
  const trazos = material === "piedra" ? VETA_PIEDRA : vetaMadera(material === "madera" ? 0.6 : 3.1, material === "madera" ? 128 : 64, material === "madera" ? 320 : 150);
  return (
    <figure className={`relative aspect-[2/5] overflow-hidden rounded ${fondo} ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 200 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none" stroke="currentColor">
        {trazos.map((d, i) => (
          <path
            key={i}
            d={d}
            className={i % 5 === 2 ? brillo : veta}
            strokeWidth={material === "piedra" ? (i === 0 || i === 3 ? 2.2 : 0.9) : [0.8, 2.4, 1, 4.5, 1.4][i % 5]}
            opacity={[0.55, 0.3, 0.7, 0.22, 0.45][i % 5] + (material === "piedra" ? 0.15 : 0)}
          />
        ))}
      </svg>
      <figcaption className="absolute inset-x-1.5 bottom-1.5 rounded bg-yeso px-2 py-1.5 text-xs leading-snug text-nogal">
        Foto pendiente: {necesita}
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const anios = resolver(INICIO.anios);
  const conFotos = !esProduccion();

  const botones = (
    <div className="mt-9 flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
      <Cta href="/#visita" sobre="nogal">
        {CTA_VISITA}
      </Cta>
      <Cta href="/#showroom" sobre="nogal" variante="enlace">
        {INICIO.conocer}
      </Cta>
    </div>
  );
  const promesa = <p className="max-w-[24ch] [text-wrap:balance] font-display text-[1.75rem] leading-[1.25] text-cantera lg:text-[2rem]">{PROMESA}</p>;
  const lineaAnios = anios && (
    <p className="mt-6 text-base text-cantera">
      {anios.valor}
      {anios.pastilla && <PastillaEjemplo />}
    </p>
  );

  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="sobre-nogal overflow-hidden">
      <div className="mx-auto max-w-pagina px-5 pb-16 pt-12 lg:px-10 lg:pb-24 lg:pt-20">
        {conFotos ? (
          <>
            <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
              <div>
                <h1 id="inicio-titulo" className="max-w-[15ch] text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.07] tracking-[-0.01em]">
                  {INICIO.titulo}
                </h1>
                <div className="mt-8">{promesa}</div>
                <p className="mt-5 max-w-[52ch]">{INICIO.entrada}</p>
                {botones}
                {lineaAnios}
              </div>
              <div className="grid grid-cols-3 items-end gap-2 sm:max-w-md sm:gap-3 lg:max-w-none">
                <Tabla material="madera" necesita="tabla completa con veta a luz rasante" />
                <Tabla material="piedra" necesita="superficie con detalle de canto" />
                <Tabla material="nogal" necesita="ambiente con luz integrada" />
              </div>
            </div>
            {/* El canto queda justo bajo las tablas. */}
            <CantoLuz className="mt-3 lg:ml-[calc((100%-4rem)*7/12+4rem)]" />
          </>
        ) : (
          <>
            <h1 id="inicio-titulo" className="max-w-[17ch] text-[clamp(2.625rem,7.2vw,6rem)] leading-[1.05] tracking-[-0.015em] lg:pt-10">
              {INICIO.titulo}
            </h1>
            <CantoLuz className="mt-10 lg:mt-14" />
            <div className="mt-12 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
              <div>
                <p className="max-w-[52ch]">{INICIO.entrada}</p>
                {botones}
              </div>
              <div>
                {promesa}
                {lineaAnios}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/Cta";
import { marca } from "@/lib/contacto";

const ENLACES = [
  { href: "/#showroom", texto: "Showroom" },
  { href: "/#lineas", texto: "Líneas" },
  { href: "/#taller", texto: "Taller" },
  { href: "/#nosotros", texto: marca.valor },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-gris/40 bg-blanco text-negro">
      <a
        href="#contenido"
        className="sr-only rounded bg-negro px-4 py-2 text-blanco focus:not-sr-only focus:px-4 focus:py-2 focus:absolute focus:left-3 focus:top-3 focus:z-10"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex max-w-pagina flex-wrap items-center justify-between gap-x-10 px-5 pt-3 md:flex-nowrap md:py-3 lg:px-10">
        <Link href="/" className="flex min-h-11 items-center rounded">
          <Image src="/img/huo-logo.png" alt="HUO Soluciones en Acabados" width={181} height={128} unoptimized loading="eager" className="h-14 w-auto" />
        </Link>
        {/* En móvil los enlaces bajan a una segunda fila; el botón queda siempre arriba. */}
        <nav aria-label="Principal" className="order-last w-full md:order-none md:ml-auto md:w-auto">
          <ul className="flex justify-between md:justify-end md:gap-8">
            {ENLACES.map(({ href, texto }) => (
              <li key={href}>
                <Link href={href} className="flex min-h-11 items-center rounded text-base hover:underline">
                  {texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Cta href="/#visita" className="text-base">
          Agende una visita
        </Cta>
      </div>
    </header>
  );
}

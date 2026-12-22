import Link from "next/link";
import Logo from "@/components/Logo";
import PastillaEjemplo from "@/components/PastillaEjemplo";
import { ALTERNOS, PROMESA, correo, direccion, horario, mostrar, telefono, whatsapp, type Dato } from "@/lib/contacto";
import { enlaceWhatsApp } from "@/lib/whatsapp";

const ENLACE = "inline-block rounded py-1 underline";

function Valor({ dato, alterno }: { dato: Dato; alterno: string }) {
  if (!mostrar(dato)) return <>{alterno}</>;
  return (
    <>
      {dato.valor}
      {dato.ejemplo && <PastillaEjemplo />}
    </>
  );
}

/** Teléfono o correo: enlace solo si el dato está confirmado. */
function Contacto({ dato, href }: { dato: Dato; href: string }) {
  if (!mostrar(dato)) return null;
  return (
    <li>
      {dato.ejemplo ? (
        <span className="inline-block py-1">
          {dato.valor}
          <PastillaEjemplo />
        </span>
      ) : (
        <a href={href} className={ENLACE}>
          {dato.valor}
        </a>
      )}
    </li>
  );
}

export default function Footer() {
  const wa = enlaceWhatsApp();
  const hayContacto = mostrar(telefono) || mostrar(correo) || wa !== null;

  return (
    // El relleno inferior deja sitio al botón flotante de WhatsApp.
    <footer className="sobre-nogal pb-24">
      <div className="mx-auto max-w-pagina px-5 pt-16 lg:px-10 lg:pt-24">
        <p className="max-w-[18ch] font-display text-4xl leading-[1.15] lg:text-5xl">{PROMESA}</p>

        <div className="mt-12 grid gap-10 border-t border-yeso/20 pt-10 md:grid-cols-[1fr_2fr_1.5fr] lg:mt-16">
          <div>
            <Logo className="text-4xl" />
          </div>
          <div>
            {/* Sin dirección, el alterno ya empieza con "Showroom": se omite el título. */}
            {mostrar(direccion) && <h2 className="text-2xl">Showroom</h2>}
            <address className="mt-3 max-w-[32ch] not-italic">
              <Valor dato={direccion} alterno={ALTERNOS.direccion} />
            </address>
            <p className="mt-2">
              <Valor dato={horario} alterno={ALTERNOS.horario} />
            </p>
          </div>
          {hayContacto && (
            <div>
              <h2 className="text-2xl">Contacto</h2>
              <ul className="mt-2">
                <Contacto dato={telefono} href={`tel:${telefono.valor.replace(/[^\d+]/g, "")}`} />
                <Contacto dato={correo} href={`mailto:${correo.valor}`} />
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className={ENLACE}>
                      Escríbanos por WhatsApp
                    </a>
                    {whatsapp.ejemplo && <PastillaEjemplo />}
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-12 text-base">
          <Link href="/aviso-de-privacidad" className={ENLACE}>
            Aviso de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}

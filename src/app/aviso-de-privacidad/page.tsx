// BORRADOR: requiere revisión legal (LFPDPPP) antes de publicarse. No es asesoría jurídica.
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { marca } from "@/lib/contacto";
import { esProduccion } from "@/lib/entorno";
import { migaAviso, serializar } from "@/lib/jsonld";

/**
 * Datos que completa el cliente. Vacío = sin entregar: en vista previa se ve el hueco;
 * en producción el texto completo no se muestra hasta tener los cuatro datos y la revisión legal.
 */
const AVISO = {
  razonSocial: "",
  rfc: "",
  domicilio: "",
  contactoArco: "", // responsable o correo que atiende solicitudes ARCO
  revisadoPorLegal: false,
  actualizado: "22 de diciembre de 2026",
};

const TITULO = "Aviso de privacidad del showroom en Guadalajara | HUO";
const DESCRIPCION =
  "Conozca cómo HUO trata los datos personales que usted envía al solicitar una visita a su showroom en Guadalajara y cómo ejercer sus derechos sobre ellos.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/aviso-de-privacidad" },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    type: "website",
    locale: "es_MX",
    siteName: marca.valor,
    url: "/aviso-de-privacidad",
    images: "/opengraph-image",
  },
  robots: { index: false },
};

function Dato({ valor, hueco }: { valor: string; hueco: string }) {
  if (valor) return <>{valor}</>;
  return <span className="rounded border border-dashed border-current px-1.5 font-medium">[{hueco}]</span>;
}

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl lg:text-3xl">{titulo}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export default function AvisoDePrivacidad() {
  const completo =
    AVISO.revisadoPorLegal && [AVISO.razonSocial, AVISO.rfc, AVISO.domicilio, AVISO.contactoArco].every(Boolean);
  const enActualizacion = esProduccion() && !completo;

  const responsable = <Dato valor={AVISO.razonSocial} hueco="Razón social por confirmar" />;
  const contacto = <Dato valor={AVISO.contactoArco} hueco="Responsable / correo ARCO" />;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializar(migaAviso()) }} />
      <Nav />
      <main id="contenido" className="mx-auto min-h-[60vh] max-w-3xl break-words px-5 py-16 lg:py-24">
        <h1 className="text-4xl lg:text-5xl">Aviso de privacidad</h1>

        {enActualizacion ? (
          <p className="mt-8">Este documento está en actualización.</p>
        ) : (
          <>
            <Seccion titulo="Responsable">
              <p>
                {responsable} (en adelante, {marca.valor}), con RFC <Dato valor={AVISO.rfc} hueco="RFC" /> y domicilio
                en <Dato valor={AVISO.domicilio} hueco="Domicilio fiscal" />, es responsable del tratamiento de sus
                datos personales.
              </p>
            </Seccion>

            <Seccion titulo="Datos que se recaban">
              <p>Al solicitar una visita, usted nos proporciona:</p>
              <ul className="list-disc pl-6">
                <li>Nombre completo y empresa u organización.</li>
                <li>Teléfono o WhatsApp, correo y ciudad.</li>
                <li>Su perfil, tipo de espacio y línea de interés.</li>
                <li>Fecha y horario preferidos.</li>
              </ul>
              <p>
                Además se registran la página desde la que envía la solicitud, el sitio o campaña que le trajo, su
                aceptación de este aviso y, para prevenir envíos automatizados, su dirección IP y datos técnicos del
                navegador. No se solicitan datos personales sensibles.
              </p>
            </Seccion>

            <Seccion titulo="Finalidades">
              <ul className="list-disc pl-6">
                <li>Atender su solicitud, contactarle y confirmar su visita al showroom.</li>
                <li>Preparar la asesoría según su proyecto y dar seguimiento a su solicitud.</li>
                <li>Conocer el origen de las solicitudes y proteger el formulario contra abusos.</li>
              </ul>
            </Seccion>

            <Seccion titulo="Encargados y transferencias">
              <p>
                Las solicitudes se registran en Bitrix24, sistema de gestión de clientes que trata los datos como
                encargado, por cuenta de {marca.valor}. La protección contra envíos automatizados usa Cloudflare
                Turnstile.
              </p>
              <p>
                {marca.valor} no transfiere sus datos a terceros sin su consentimiento, salvo en los casos que la ley
                permite.
              </p>
            </Seccion>

            <Seccion titulo="Derechos ARCO">
              <p>
                Usted puede acceder a sus datos, rectificarlos, cancelarlos u oponerse a su tratamiento. Envíe su
                solicitud a {contacto} con su nombre, un medio para responderle, un documento que acredite su identidad
                y la descripción de lo que solicita.
              </p>
            </Seccion>

            <Seccion titulo="Revocación del consentimiento">
              <p>
                Puede revocar su consentimiento o pedir que se limite el uso de sus datos por el mismo medio:{" "}
                {contacto}.
              </p>
            </Seccion>

            <Seccion titulo="Cambios a este aviso">
              <p>Cualquier cambio se publicará en esta misma página.</p>
              <p>Última actualización: {AVISO.actualizado}.</p>
            </Seccion>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

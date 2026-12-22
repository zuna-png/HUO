import CantoLuz from "@/components/CantoLuz";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

// Página provisional: las secciones completas llegan en el encargo E6.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="contenido">
        <section id="inicio" aria-labelledby="inicio-titulo" className="sobre-nogal overflow-hidden pb-14">
          <div className="mx-auto flex min-h-[68svh] max-w-pagina flex-col justify-end px-5 py-14 lg:px-10 lg:py-24">
            <h1
              id="inicio-titulo"
              className="max-w-[17ch] text-[clamp(2.625rem,7vw,5.5rem)] leading-[1.06] tracking-[-0.01em]"
            >
              Un showroom en Guadalajara para ver su proyecto antes de construirlo.
            </h1>
            <div className="mt-10 flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center">
              <Cta href="/#visita" sobre="nogal">
                Agende una visita de diseño previa cita
              </Cta>
              <Cta href="/#showroom" sobre="nogal" variante="enlace">
                Conozca el showroom
              </Cta>
            </div>
          </div>
          <div className="mx-auto max-w-pagina px-5 lg:px-10">
            <CantoLuz />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

const ENLACE = "underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

// openGraph y twitter en null: la 404 no hereda el og:url "/" del inicio. Next agrega el noindex.
export const metadata: Metadata = {
  title: "Página no encontrada | HUO",
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="contenido" className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center gap-6 px-6 py-24">
        <h1 className="text-3xl">No encontramos esta página.</h1>
        <p>
          <Link href="/" className={ENLACE}>
            Vuelva al inicio
          </Link>{" "}
          o{" "}
          <Link href="/#visita" className={ENLACE}>
            agende su visita
          </Link>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}

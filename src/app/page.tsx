import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Lineas from "@/components/Lineas";
import Nav from "@/components/Nav";
import Nosotros from "@/components/Nosotros";
import Preguntas from "@/components/Preguntas";
import Showroom from "@/components/Showroom";
import Taller from "@/components/Taller";
import Visita from "@/components/Visita";
import { grafoSitio, serializar } from "@/lib/jsonld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializar(grafoSitio()) }} />
      <Nav />
      <main id="contenido">
        <Hero />
        <Showroom />
        <Lineas />
        <Taller />
        <Nosotros />
        <Preguntas />
        <Visita />
      </main>
      <Footer />
    </>
  );
}

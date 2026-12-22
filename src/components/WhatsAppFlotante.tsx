"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import PastillaEjemplo from "@/components/PastillaEjemplo";
import { whatsapp } from "@/lib/contacto";
import { enlaceWhatsApp } from "@/lib/whatsapp";

const CAMPOS = "input, select, textarea";

/** Se oculta donde taparía contenido: sobre el formulario, al escribir y, en móvil, sobre el hero y el pie. */
export default function WhatsAppFlotante() {
  const href = enlaceWhatsApp();
  const ruta = usePathname();
  const [tapa, setTapa] = useState(true); // oculto hasta medir
  const [escribiendo, setEscribiendo] = useState(false);

  useEffect(() => {
    const movil = window.matchMedia("(max-width: 767px)");
    const visibles = new Set<Element>();
    const evaluar = () =>
      setTapa([...visibles].some((el) => el.id === "visita" || movil.matches));
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) visibles.add(e.target);
        else visibles.delete(e.target);
      }
      evaluar();
    });
    const zonas = document.querySelectorAll("#visita, #inicio, footer");
    zonas.forEach((z) => observador.observe(z));
    if (!zonas.length) setTapa(false);
    movil.addEventListener("change", evaluar);
    return () => {
      observador.disconnect();
      movil.removeEventListener("change", evaluar);
    };
  }, [ruta]);

  useEffect(() => {
    const revisar = (el: EventTarget | null) => setEscribiendo(el instanceof Element && el.matches(CAMPOS));
    const entra = (e: FocusEvent) => revisar(e.target);
    const sale = (e: FocusEvent) => revisar(e.relatedTarget);
    document.addEventListener("focusin", entra);
    document.addEventListener("focusout", sale);
    return () => {
      document.removeEventListener("focusin", entra);
      document.removeEventListener("focusout", sale);
    };
  }, []);

  if (!href) return null;
  return (
    <aside aria-label="Contacto por WhatsApp" hidden={tapa || escribiendo} className="fixed bottom-4 right-4 z-30">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center rounded border border-blanco bg-rojo-accion px-4 text-base font-semibold text-blanco hover:bg-negro"
      >
        WhatsApp
        {whatsapp.ejemplo && <PastillaEjemplo />}
      </a>
    </aside>
  );
}

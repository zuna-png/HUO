import PastillaEjemplo from "@/components/PastillaEjemplo";
import { whatsapp } from "@/lib/contacto";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export default function WhatsAppFlotante() {
  const href = enlaceWhatsApp();
  if (!href) return null;
  return (
    <aside aria-label="Contacto por WhatsApp" className="fixed bottom-4 right-4 z-30">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center rounded border border-yeso bg-bronce px-4 text-base font-semibold text-yeso hover:bg-nogal"
      >
        WhatsApp
        {whatsapp.ejemplo && <PastillaEjemplo />}
      </a>
    </aside>
  );
}

import type { Metadata } from "next";
import { Albert_Sans, Libre_Caslon_Display } from "next/font/google";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";
import { marca } from "@/lib/contacto";
import { esProduccion, sitioUrl } from "@/lib/entorno";
import { DESCRIPCION } from "@/lib/jsonld";
import "./globals.css";

const display = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const sans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// PLAN.md, sección 6.4.
const TITULO = "Showroom de acabados de diseño en Guadalajara | HUO";

export const metadata: Metadata = {
  metadataBase: new URL(sitioUrl()),
  title: TITULO,
  description: DESCRIPCION,
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    type: "website",
    locale: "es_MX",
    siteName: marca.valor,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // En producción no se emite: así la 404 conserva solo su noindex.
  ...(!esProduccion() && { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${sans.variable}`}>
      <body>
        {children}
        <WhatsAppFlotante />
      </body>
    </html>
  );
}

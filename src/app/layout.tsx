import type { Metadata } from "next";
import { Albert_Sans, Libre_Caslon_Display } from "next/font/google";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";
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

export const metadata: Metadata = {
  title: "HUO",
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

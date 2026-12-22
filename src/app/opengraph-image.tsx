import { ImageResponse } from "next/og";
import { INICIO } from "@/data/textos";
import { marca } from "@/lib/contacto";

export const alt = `${marca.valor}: ${INICIO.titulo}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Hex copiados de tailwind.config.ts (next/og no lee Tailwind).
const NOGAL = "#2E1F17";
const YESO = "#F4EDE3";
const LATON = "#C39A58";
const LUZ = "#FFD59A";

/** Libre Caslon Display en TTF desde Google Fonts, al compilar. Sin red, queda la fuente por defecto de next/og. */
async function caslon(): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch("https://fonts.googleapis.com/css2?family=Libre+Caslon+Display")).text();
    const url = css.match(/src: url\((https:[^)]+\.ttf)\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const fuente = await caslon();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: NOGAL,
          color: YESO,
          padding: 80,
          fontFamily: fuente ? "Caslon" : undefined,
        }}
      >
        <div style={{ display: "flex", fontSize: 72, color: LATON, letterSpacing: 4 }}>{marca.valor}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.15, maxWidth: 960 }}>{INICIO.titulo}</div>
          {/* Canto de luz. */}
          <div style={{ display: "flex", marginTop: 48, height: 4, background: LUZ, boxShadow: `0 10px 36px 4px ${LUZ}66` }} />
        </div>
      </div>
    ),
    { ...size, fonts: fuente ? [{ name: "Caslon", data: fuente, weight: 400, style: "normal" }] : undefined },
  );
}

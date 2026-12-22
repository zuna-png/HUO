import { ImageResponse } from "next/og";
import { INICIO } from "@/data/textos";
import { marca } from "@/lib/contacto";

export const alt = `${marca.valor}: ${INICIO.titulo}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Hex copiados de tailwind.config.ts (next/og no lee Tailwind).
const NEGRO = "#231F20";
const BLANCO = "#FFFFFF";
const ROJO = "#FF0000";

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
          background: NEGRO,
          color: BLANCO,
          padding: 80,
          fontFamily: fuente ? "Caslon" : undefined,
        }}
      >
        <div style={{ display: "flex", fontSize: 72, letterSpacing: 4 }}>{marca.valor}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.15, maxWidth: 960 }}>{INICIO.titulo}</div>
          {/* Línea roja. */}
          <div style={{ display: "flex", marginTop: 48, height: 4, background: ROJO }} />
        </div>
      </div>
    ),
    { ...size, fonts: fuente ? [{ name: "Caslon", data: fuente, weight: 400, style: "normal" }] : undefined },
  );
}

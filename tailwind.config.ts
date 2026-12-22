import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    // Reemplaza (no extiende) la paleta: solo existen los colores de HUO.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      negro: "#231F20",
      blanco: "#FFFFFF",
      humo: "#F2F2F2",
      grafito: "#5A5C5F",
      gris: "#8F9194", // solo líneas, bordes y detalles decorativos
      rojo: "#FF0000", // logo, línea firma y detalles grandes
      "rojo-accion": "#DF0000", // botones, enlaces, errores y foco
    },
    borderRadius: { none: "0", DEFAULT: "2px" },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      maxWidth: { medida: "68ch", pagina: "80rem" },
    },
  },
  plugins: [],
};

export default config;

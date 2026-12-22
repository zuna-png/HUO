import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    // Reemplaza (no extiende) la paleta: solo existen los colores de HUO.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      nogal: "#2E1F17",
      yeso: "#F4EDE3",
      cantera: "#E4D7C5",
      tabaco: "#6A5646",
      bronce: "#6F4F1F",
      laton: "#C39A58",
      luz: "#FFD59A",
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

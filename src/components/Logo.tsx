import { marca } from "@/lib/contacto";

/** Palabra de la marca para fondos negros (el logotipo a color lleva texto negro). No es el monograma. */
export default function Logo({ className = "text-3xl" }: { className?: string }) {
  return <span className={`font-display leading-none tracking-[0.04em] ${className}`}>{marca.valor}</span>;
}

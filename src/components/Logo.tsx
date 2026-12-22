import { marca } from "@/lib/contacto";

/** Marcador tipográfico mientras llega el logotipo a una tinta. No es el monograma. */
export default function Logo({ className = "text-3xl" }: { className?: string }) {
  return <span className={`font-display leading-none tracking-[0.04em] ${className}`}>{marca.valor}</span>;
}

import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  /** Fondo donde se coloca: el latón solo se usa sobre nogal; sobre claro, bronce. */
  sobre?: "nogal" | "claro";
  variante?: "primario" | "enlace";
  className?: string;
};

const ESTILOS = {
  primario: {
    nogal: "bg-laton text-nogal hover:bg-yeso",
    claro: "bg-bronce text-yeso hover:bg-nogal",
  },
  enlace: {
    nogal: "text-laton underline hover:decoration-2",
    claro: "text-bronce underline hover:decoration-2",
  },
};

export default function Cta({ href, children, sobre = "claro", variante = "primario", className = "" }: Props) {
  const base =
    variante === "primario"
      ? "inline-flex min-h-11 items-center justify-center rounded px-5 py-2.5 text-balance text-center font-semibold leading-snug"
      : "inline-flex min-h-11 items-center rounded font-medium";
  return (
    <Link href={href} className={`${base} ${ESTILOS[variante][sobre]} ${className}`}>
      {children}
    </Link>
  );
}

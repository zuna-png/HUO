import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  /** Fondo donde se coloca: el botón es rojo en ambos; cambian el hover y el enlace. */
  sobre?: "negro" | "claro";
  variante?: "primario" | "enlace";
  className?: string;
};

const ESTILOS = {
  primario: {
    negro: "bg-rojo-accion text-blanco hover:bg-blanco hover:text-negro",
    claro: "bg-rojo-accion text-blanco hover:bg-negro",
  },
  enlace: {
    negro: "text-blanco underline decoration-rojo hover:decoration-2",
    claro: "text-rojo-accion underline hover:decoration-2",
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

/** Línea de luz cálida bajo una tabla o bloque. Estilos y animación en globals.css. */
export default function CantoLuz({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`canto-luz ${className}`} />;
}

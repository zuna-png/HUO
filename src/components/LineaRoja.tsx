/** Línea roja bajo una tabla o bloque. Estilos y animación en globals.css. */
export default function LineaRoja({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`linea-roja ${className}`} />;
}

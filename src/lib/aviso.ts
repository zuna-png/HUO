// Datos del aviso de privacidad y candado de publicación (PLAN.md 9.2). Solo se usa en el servidor.
import { esProduccion } from "@/lib/entorno";

/**
 * Datos que completa el cliente. Vacío = sin entregar: en vista previa se ve el hueco;
 * en producción el texto completo no se muestra hasta tener los cuatro datos y la revisión legal.
 */
export const AVISO = {
  razonSocial: "",
  rfc: "",
  domicilio: "",
  contactoArco: "", // responsable o correo que atiende solicitudes ARCO
  revisadoPorLegal: false,
  actualizado: "22 de diciembre de 2026",
};

/** true con razón social, RFC, domicilio, contacto ARCO y revisión legal. */
export function avisoCompleto(): boolean {
  return AVISO.revisadoPorLegal && [AVISO.razonSocial, AVISO.rfc, AVISO.domicilio, AVISO.contactoArco].every(Boolean);
}

/** En producción no se recaban datos sin aviso completo: sin formulario y la API responde 503. */
export function avisoBloqueaFormulario(): boolean {
  return esProduccion() && !avisoCompleto();
}

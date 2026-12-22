"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { marca, whatsapp } from "@/lib/contacto";
import {
  ESPACIOS,
  HORARIOS,
  LIMITES_VISITA as MAX,
  LINEAS_CONFIRMADAS,
  PERFILES,
  fechaMinima,
  lineasVisibles,
  validarVisita,
  type ErroresVisita,
  type Visita,
} from "@/lib/visita";
import { MENSAJES, enlaceWhatsApp } from "@/lib/whatsapp";
import PastillaEjemplo from "./PastillaEjemplo";
import Turnstile from "./Turnstile";

type Clave = Exclude<keyof Visita, "web">;

// Orden visual de los campos: define cuál recibe el foco y cómo se listan en el resumen.
const CAMPOS: Record<Clave, string> = {
  nombre: "Nombre completo",
  empresa: "Empresa u organización",
  telefono: "Teléfono o WhatsApp",
  correo: "Correo",
  ciudad: "Ciudad",
  perfil: "Su perfil",
  espacio: "Tipo de espacio",
  linea: "Línea de interés",
  fecha: "Fecha preferida",
  horario: "Horario preferido",
  consentimiento: "Aviso de privacidad",
};

const VACIA: Visita = {
  nombre: "", empresa: "", telefono: "", correo: "", ciudad: "", perfil: "",
  espacio: "", linea: "", fecha: "", horario: "", consentimiento: false, web: "",
};

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const SIN_CONEXION = "No pudimos enviar su solicitud. Revise su conexión e intente de nuevo.";

const CAMPO =
  "mt-1.5 block min-h-12 w-full min-w-0 rounded border-2 border-grafito bg-blanco px-3 py-2 text-base text-negro aria-[invalid=true]:border-rojo-accion aria-[invalid=true]:shadow-[inset_6px_0_0_theme(colors.rojo-accion)]";

const BOTON =
  "inline-flex min-h-11 w-full items-center justify-center rounded bg-rojo-accion px-5 py-2.5 text-balance text-center font-semibold leading-snug text-blanco hover:bg-negro sm:w-auto";

/** Lee ?linea= al montar y en cada navegación interna que la cambie. */
function Prellenado({ alLeer }: { alLeer: (linea: string) => void }) {
  const linea = useSearchParams().get("linea");
  useEffect(() => {
    if (linea) alLeer(linea);
  }, [linea, alLeer]);
  return null;
}

const id = (k: Clave) => `visita-${k}`;

export default function FormularioVisita() {
  // Con una sola línea visible no hay nada que elegir: no se muestra el campo y se envía ese valor.
  const lineas = lineasVisibles();
  const [datos, setDatos] = useState<Visita>(() => ({ ...VACIA, linea: lineas.length === 1 ? lineas[0] : "" }));
  const [errores, setErrores] = useState<ErroresVisita>({});
  const [resumen, setResumen] = useState("");
  const [errorEnvio, setErrorEnvio] = useState("");
  const [estado, setEstado] = useState<"editando" | "enviando" | "enviado">("editando");
  const [token, setToken] = useState("");
  const [reinicio, setReinicio] = useState(0);
  const [foco, setFoco] = useState<{ id: string } | null>(null);
  // Vacía hasta montar: la fecha del build quedaría vieja y, sin JavaScript, el botón no envía.
  const [minima, setMinima] = useState("");
  const formulario = useRef<HTMLFormElement>(null);
  const origen = useRef<Record<string, string>>({});

  useEffect(() => {
    setMinima(fechaMinima());
    // Se guardan al llegar: la navegación interna a ?linea= las quita de la URL.
    const q = new URLSearchParams(window.location.search);
    origen.current = Object.fromEntries(UTM.map((k) => [k, q.get(k) ?? ""]));
  }, []);

  useEffect(() => {
    if (foco) document.getElementById(foco.id)?.focus();
  }, [foco]);

  const prellenar = useCallback((linea: string) => {
    if (!(lineasVisibles() as readonly string[]).includes(linea)) return;
    setDatos((p) => ({ ...p, linea }));
    setErrores((p) => ({ ...p, linea: undefined }));
    if (window.location.hash === "#visita") formulario.current?.focus({ preventScroll: true });
  }, []);

  // Repetir el mismo enlace no cambia la URL: se vuelve a preseleccionar al pulsarlo.
  useEffect(() => {
    const alPulsar = (e: MouseEvent) => {
      const enlace = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href*="linea="]') : null;
      const linea = enlace && new URL(enlace.href).searchParams.get("linea");
      if (!linea) return;
      prellenar(linea);
      // Con el mismo enlace la URL no cambia y no hay navegación: se baja a la sección a mano.
      requestAnimationFrame(() => document.getElementById("visita")?.scrollIntoView({ block: "start" }));
    };
    document.addEventListener("click", alPulsar);
    return () => document.removeEventListener("click", alPulsar);
  }, [prellenar]);

  const cambiar = <K extends keyof Visita>(k: K, v: Visita[K]) => {
    setDatos((p) => ({ ...p, [k]: v }));
    setErrores((p) => ({ ...p, [k]: undefined }));
  };

  /** El primer campo con error, en el orden visual. En el horario, el primer radio. */
  const primerError = (e: ErroresVisita) => {
    const k = (Object.keys(CAMPOS) as Clave[]).find((c) => e[c]);
    return k && { id: k === "horario" ? `${id(k)}-0` : id(k) };
  };

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    if (estado === "enviando") return;
    setErrorEnvio("");
    const e = validarVisita(datos);
    setErrores(e);
    const primero = primerError(e);
    if (primero) {
      const faltan = (Object.keys(CAMPOS) as Clave[]).filter((c) => e[c]).map((c) => CAMPOS[c]);
      setResumen(`Revise ${faltan.length === 1 ? "este campo" : `estos ${faltan.length} campos`}: ${faltan.join(", ")}.`);
      setFoco(primero);
      return;
    }
    setResumen("");
    setEstado("enviando");

    let mensaje = SIN_CONEXION;
    let delServidor: ErroresVisita | undefined;
    try {
      const q = new URLSearchParams(window.location.search);
      const res = await fetch("/api/visita", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({
          ...datos,
          ...Object.fromEntries(UTM.map((k) => [k, q.get(k) ?? origen.current[k] ?? ""])),
          turnstile: token,
          pagina: window.location.pathname,
          referente: document.referrer,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setEstado("enviado");
        setFoco({ id: "visita-exito" });
        return;
      }
      if (typeof json.error === "string") mensaje = json.error;
      delServidor = json.errores;
    } catch {
      // Sin red, tiempo agotado o respuesta que no es JSON: queda el mensaje genérico.
    }
    // El token de Turnstile es de un solo uso.
    setToken("");
    setReinicio((n) => n + 1);
    setEstado("editando");
    setErrorEnvio(mensaje);
    if (delServidor) setErrores(delServidor);
    setFoco((delServidor && primerError(delServidor)) || { id: "visita-error" });
  }

  if (estado === "enviado") {
    const fecha = new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${datos.fecha}T00:00:00Z`));
    const enlace = enlaceWhatsApp(MENSAJES.trasFormulario(datos.nombre.trim(), fecha, datos.horario.toLowerCase()));
    return (
      <div id="visita-exito" role="status" tabIndex={-1} className="rounded border-2 border-negro p-6">
        <p className="text-xl">Recibimos su solicitud. Un asesor le confirmará la fecha y el horario.</p>
        {enlace && (
          <p className="mt-5">
            <a href={enlace} target="_blank" rel="noopener noreferrer" className={BOTON}>
              Continuar por WhatsApp
            </a>
            {whatsapp.ejemplo && <PastillaEjemplo />}
          </p>
        )}
      </div>
    );
  }

  const describe = (k: Clave, ayuda?: boolean) =>
    [ayuda && `${id(k)}-ayuda`, errores[k] && `${id(k)}-error`].filter(Boolean).join(" ") || undefined;

  const a11y = (k: Clave, ayuda?: boolean) => ({
    id: id(k),
    name: k,
    "aria-required": true,
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": describe(k, ayuda),
  });

  const error = (k: Clave) =>
    errores[k] && (
      <p id={`${id(k)}-error`} className="mt-1.5 text-[0.9375rem] font-semibold text-rojo-accion">
        {errores[k]}
      </p>
    );

  const etiqueta = (k: Clave) => (
    <label htmlFor={id(k)} className="block font-medium">
      {CAMPOS[k]}
    </label>
  );

  const ayuda = (k: Clave, texto: string) => (
    <p id={`${id(k)}-ayuda`} className="text-[0.9375rem] text-grafito">
      {texto}
    </p>
  );

  const texto = (
    k: "nombre" | "empresa" | "telefono" | "correo" | "ciudad" | "fecha",
    extra: React.InputHTMLAttributes<HTMLInputElement>,
    nota?: string,
  ) => (
    <div className="min-w-0">
      {etiqueta(k)}
      {nota && ayuda(k, nota)}
      <input
        {...a11y(k, !!nota)}
        maxLength={MAX[k]}
        value={datos[k]}
        onChange={(e) => cambiar(k, e.target.value)}
        className={CAMPO}
        {...extra}
      />
      {error(k)}
    </div>
  );

  const lista = (k: "perfil" | "espacio" | "linea", opciones: readonly string[], rotulo = (o: string) => o) => (
    <div className="min-w-0">
      {etiqueta(k)}
      <select {...a11y(k)} value={datos[k]} onChange={(e) => cambiar(k, e.target.value)} className={CAMPO}>
        <option value="">Elija una opción</option>
        {opciones.map((o) => (
          <option key={o} value={o}>
            {rotulo(o)}
          </option>
        ))}
      </select>
      {error(k)}
    </div>
  );

  const confirmadas: ReadonlySet<string> = LINEAS_CONFIRMADAS;

  return (
    <form
      ref={formulario}
      onSubmit={enviar}
      noValidate
      tabIndex={-1}
      aria-label="Solicitud de visita"
      aria-busy={estado === "enviando"}
      className="relative"
    >
      <Suspense fallback={null}>
        <Prellenado alLeer={prellenar} />
      </Suspense>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          No llenar
          <input name="web" tabIndex={-1} autoComplete="off" value={datos.web} onChange={(e) => cambiar("web", e.target.value)} />
        </label>
      </div>

      <p className="text-grafito">Todos los campos son obligatorios.</p>

      {resumen && Object.values(errores).some(Boolean) && (
        <p role="alert" className="mt-4 rounded border-2 border-rojo-accion px-4 py-3 font-medium text-rojo-accion">
          {resumen}
        </p>
      )}

      <div className="mt-5 grid items-start gap-5 sm:grid-cols-2">
        {texto("nombre", { autoComplete: "name" })}
        {texto("empresa", { autoComplete: "organization" }, "Si el proyecto es personal, escriba Particular.")}
        {texto("telefono", { type: "tel", inputMode: "tel", autoComplete: "tel" }, "10 dígitos o más.")}
        {texto("correo", { type: "email", inputMode: "email", autoComplete: "email" })}
        {texto("ciudad", { autoComplete: "address-level2" })}
        {lista("perfil", PERFILES)}
        {lista("espacio", ESPACIOS)}
        {lineas.length > 1 &&
          lista("linea", lineas, (o) => (o === "Aún no lo sé" || confirmadas.has(o) ? o : `${o} (Ejemplo)`))}
        {texto(
          "fecha",
          // El icono del calendario recibe el foco dentro del campo y no pinta el suyo.
          { type: "date", min: minima || undefined, className: `${CAMPO} focus-within:outline focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-rojo-accion` },
          "A partir de mañana.",
        )}

        <fieldset
          role="radiogroup"
          aria-labelledby={`${id("horario")}-leyenda`}
          aria-required="true"
          aria-invalid={errores.horario ? true : undefined}
          aria-describedby={describe("horario")}
          className="min-w-0 sm:col-span-2"
        >
          <legend id={`${id("horario")}-leyenda`} className="font-medium">
            {CAMPOS.horario}
          </legend>
          <div className="mt-1.5 flex flex-wrap gap-3">
            {HORARIOS.map((h, i) => (
              <label key={h} className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded border-2 border-grafito px-4">
                <input
                  id={`${id("horario")}-${i}`}
                  type="radio"
                  name="horario"
                  value={h}
                  checked={datos.horario === h}
                  onChange={() => cambiar("horario", h)}
                  aria-describedby={describe("horario")}
                  className="h-5 w-5 accent-rojo-accion"
                />
                {h}
              </label>
            ))}
          </div>
          {error("horario")}
        </fieldset>
      </div>

      <div className="mt-6">
        <div className="flex items-start gap-3">
          <input
            {...a11y("consentimiento")}
            type="checkbox"
            checked={datos.consentimiento}
            onChange={(e) => cambiar("consentimiento", e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-rojo-accion"
          />
          <label htmlFor={id("consentimiento")}>
            Leí y acepto el{" "}
            <a href="/aviso-de-privacidad" target="_blank" rel="noopener" className="text-rojo-accion underline hover:decoration-2">
              aviso de privacidad
            </a>{" "}
            (se abre en otra pestaña).
          </label>
        </div>
        {error("consentimiento")}
      </div>

      <Turnstile onToken={setToken} reinicio={reinicio} />

      {errorEnvio && (
        <p id="visita-error" role="alert" tabIndex={-1} className="mt-6 rounded border-2 border-rojo-accion px-4 py-3 font-medium text-rojo-accion">
          {errorEnvio}
        </p>
      )}

      <p id="visita-reserva" className="mt-6 text-grafito">
        Esta solicitud todavía no reserva la fecha: un asesor de {marca.valor} se la confirmará.
      </p>

      <button
        type="submit"
        aria-describedby="visita-reserva"
        disabled={!minima || estado === "enviando"}
        className={`mt-3 ${BOTON} ${estado === "enviando" ? "cursor-wait" : ""}`}
      >
        {estado === "enviando" ? "Enviando…" : "Solicitar visita"}
      </button>
      <noscript>
        <p className="mt-3 font-medium">Para enviar la solicitud, active JavaScript o llámenos para agendar.</p>
      </noscript>
    </form>
  );
}

"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

type ApiTurnstile = {
  render: (el: HTMLElement, opciones: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: ApiTurnstile;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Widget de Cloudflare Turnstile. Sin llave de sitio no renderiza nada. Cambie `reinicio` para reiniciarlo. */
export default function Turnstile({ onToken, reinicio = 0 }: { onToken: (token: string) => void; reinicio?: number }) {
  const contenedor = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const alToken = useRef(onToken);

  useEffect(() => {
    alToken.current = onToken;
  }, [onToken]);

  useEffect(() => {
    if (reinicio > 0 && widgetId.current) window.turnstile?.reset(widgetId.current);
  }, [reinicio]);

  useEffect(
    () => () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    },
    [],
  );

  if (!SITE_KEY) return null;

  function montar() {
    if (!contenedor.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(contenedor.current, {
      sitekey: SITE_KEY,
      language: "es",
      theme: "light",
      size: "flexible",
      appearance: "interaction-only",
      callback: (t: string) => alToken.current(t),
      "expired-callback": () => alToken.current(""),
      "error-callback": () => alToken.current(""),
    });
  }

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={montar} />
      <div ref={contenedor} className="mt-6" />
    </>
  );
}

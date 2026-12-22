/** @type {import('next').NextConfig} */

// Redirecciones 301 desde las URLs del sitio anterior (ver PLAN.md §3.4).
const REDIRECCIONES = [
  ["/quienes-somos", "/#nosotros"],
  ["/showroom", "/#showroom"],
  ["/contacto", "/#visita"],
  ["/pisos-de-madera", "/#lineas"],
  ["/laminados-decorativos", "/#lineas"],
  ["/superficies-solidas", "/#lineas"],
  ["/glasliner", "/#lineas"],
  ["/adhesivos", "/#lineas"],
  ["/rehau/:path*", "/#lineas"],
  ["/pdf/laminados-decorativos.pdf", "/#lineas"],
  ["/lynx-taller-de-servicios", "/#taller"],
  ["/nuestros-clientes", "/"],
  ["/politicas-de-privacidad", "/aviso-de-privacidad"],
];

// Encabezados de seguridad. La CSP va en modo Report-Only primero (no bloquea nada).
// challenges.cloudflare.com es Turnstile; las fuentes de next/font se sirven desde el propio sitio ('self').
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const ENCABEZADOS = [
  { key: "Content-Security-Policy-Report-Only", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  // Sin includeSubDomains ni preload: no forzar HTTPS en subdominios ni en servicios del dominio.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig = {
  // SITIO_URL se fija en build para servidor y navegador (ver src/lib/entorno.ts)
  env: { SITIO_URL: process.env.SITIO_URL ?? "" },
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/:path*", headers: ENCABEZADOS }];
  },
  async redirects() {
    return REDIRECCIONES.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
};

export default nextConfig;

/**
 * Fuente única de verdad para datos de contacto y de la organización.
 * Reemplaza los 4 números/mails inconsistentes que había en el sitio legacy
 * (client/src/components/{Header,cecilia/Footer}.tsx, páginas de servicio, LocalBusinessSEO.tsx).
 * Todo link de WhatsApp/mail del sitio nuevo consume esto — nunca hardcodear en un componente.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://datavoices.com.ar";

/**
 * Feedback SEO/GEO ítem 1: el preview no se puede indexar. Se probó vía
 * header X-Robots-Tag en el middleware (proxy.ts), pero en Netlify las
 * páginas SSG se sirven como asset estático por una vía separada del
 * middleware — el header se pierde. Se resuelve en build-time con esta env
 * var (setear NEXT_PUBLIC_NOINDEX_ALL=true SOLO en el sitio de preview de
 * Netlify), que fuerza <meta name="robots" content="noindex,nofollow">
 * horneado en el HTML de cada página. En producción queda sin setear.
 */
export const NOINDEX_ALL = process.env.NEXT_PUBLIC_NOINDEX_ALL === "true";

/**
 * Medición, solo con dv_consent === "granted":
 * - PostHog. Sin key no se inicializa nada — el sitio funciona igual y no
 *   manda eventos. Se setea como env var del sitio en Netlify, no se commitea.
 *   NEXT_PUBLIC_POSTHOG_KEY: "Project API Key" (empieza con phc_).
 *   NEXT_PUBLIC_POSTHOG_HOST: host de la región (us o eu).
 * - GA4. El measurement ID es fijo. El tag no se inyecta antes del consentimiento.
 */
export const GA_MEASUREMENT_ID = "G-XE58EL3RQZ";

export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "";
export const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

/**
 * Píxel de Meta. Se lee de NEXT_PUBLIC_META_PIXEL_ID y, si no está o no es
 * numérico, usa el ID de producción. El script solo se inyecta con consentimiento.
 */
const DEFAULT_META_PIXEL_ID = "1309602020541935";
const configuredPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
export const META_PIXEL_ID =
  configuredPixelId && /^\d{6,20}$/.test(configuredPixelId) ? configuredPixelId : DEFAULT_META_PIXEL_ID;

export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hola@datavoices.com.ar",
  /** Formato E.164 sin "+", listo para wa.me/. */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5491173709382",
  /** Formato de despliegue visual. */
  phoneDisplay: "+54 9 11 7370-9382",
  phoneE164: `+${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5491173709382"}`,
  city: "Buenos Aires",
  region: "CABA",
  country: "AR",
} as const;

export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/company/data-voices/",
  instagram: "https://www.instagram.com/datavoices/",
} as const;

export const ORG = {
  name: "Data Voices",
  legalName: "Data Voices",
  foundingDate: "2023",
} as const;

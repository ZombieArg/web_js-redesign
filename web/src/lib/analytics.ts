import posthog from "posthog-js";
import { GA_MEASUREMENT_ID, POSTHOG_KEY } from "@/lib/constants";
import { hasAnalyticsConsent } from "@/lib/consent";
import { attributionContext, pageContext, storedServiceInterest } from "@/lib/tracking";

/**
 * Wrapper único para eventos de producto. Los componentes llaman acá, no a
 * posthog directo: sin key, sin consentimiento o sin init es un no-op.
 */
export function captureEvent(event: string, properties?: Record<string, unknown>) {
  if (!POSTHOG_KEY || typeof window === "undefined" || !hasAnalyticsConsent() || !posthog.__loaded) return;
  if (posthog.has_opted_out_capturing()) return;
  try {
    const serviceInterest = event === "form_start" || event === "form_submit"
      ? storedServiceInterest()
      : null;
    posthog.capture(event, {
      ...attributionContext(),
      ...pageContext(window.location.pathname),
      ...properties,
      ...(serviceInterest ? { service_interest: serviceInterest } : {}),
    });
  } catch {
    // Una falla de medición no debe cambiar el resultado del formulario.
  }
}

/** Mismo contexto que captureEvent, pero solo a GA4 y solo con consentimiento. */
export function captureGaEvent(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined" || !hasAnalyticsConsent() || typeof window.gtag !== "function") return;
  const params: Record<string, string | number> = {};
  const merged: Record<string, unknown> = {
    ...attributionContext(),
    ...pageContext(window.location.pathname),
    ...properties,
  };
  for (const [key, value] of Object.entries(merged)) {
    if (typeof value === "string") {
      if (value) params[key] = value;
    } else if (typeof value === "number" && Number.isFinite(value)) {
      params[key] = value;
    }
  }
  params.send_to = GA_MEASUREMENT_ID;
  try {
    window.gtag("event", event, params);
  } catch {
    // Una falla de medición no debe cambiar el click.
  }
}

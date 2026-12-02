"use client";

import { useCallback, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import posthog from "posthog-js";
import { POSTHOG_HOST, POSTHOG_KEY } from "@/lib/constants";
import { captureEvent, captureGaEvent } from "@/lib/analytics";
import { applyAnalyticsConsent, stopVendorCapture } from "@/lib/analytics-consent";
import { hasAnalyticsConsent, subscribeConsent } from "@/lib/consent";
import { attributionContext, pageContext, rememberEntryCta, rememberServiceInterest, updateTouches } from "@/lib/tracking";

/**
 * PostHog solo se inicializa con dv_consent === "granted".
 * Sin NEXT_PUBLIC_POSTHOG_KEY, o antes de aceptar, no hay init ni requests
 * a PostHog (ni ingesta ni assets). El pageview es manual: con App Router
 * el automático no ve los cambios de ruta.
 */
function initPostHog() {
  if (!POSTHOG_KEY || typeof window === "undefined" || !hasAnalyticsConsent()) return false;
  if (!posthog.__loaded) {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      capture_pageview: false,
      capture_pageleave: true,
      person_profiles: "identified_only",
      persistence: "localStorage+cookie",
      disable_session_recording: true,
    });
  }
  // Una revocación previa puede haber dejado el opt-out guardado.
  if (posthog.has_opted_out_capturing()) {
    posthog.opt_in_capturing({ captureEventName: false });
  }
  return true;
}

function PageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const capturePage = useCallback(() => {
    updateTouches();
    if (!initPostHog()) {
      if (!hasAnalyticsConsent()) stopVendorCapture();
      return;
    }
    if (pageContext(pathname).page_type === "servicio") {
      rememberServiceInterest(pathname.split("/").pop() ?? "");
    }
    // Remove the super property saved by earlier releases before any event is sent.
    posthog.unregister("service_interest");
    posthog.register({ ...attributionContext(), ...pageContext(pathname) });
    const query = searchParams.toString();
    posthog.capture("$pageview", {
      $current_url: window.location.origin + pathname + (query ? `?${query}` : ""),
    });
  }, [pathname, searchParams]);

  useEffect(() => subscribeConsent(() => {
    const alreadyLoaded = posthog.__loaded;
    const granted = hasAnalyticsConsent();
    applyAnalyticsConsent();
    // La navegación ya manda el pageview. Acá solo el alta del consentimiento.
    if (granted && !alreadyLoaded) capturePage();
  }), [capturePage]);

  useEffect(() => {
    capturePage();
  }, [capturePage]);

  useEffect(() => {
    function trackClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const target = event.target;
      const faq = target.closest<HTMLElement>("[data-faq-id]");
      if (faq) {
        const details = faq.closest("details");
        if (details && !details.open) captureEvent("faq_open", { faq_id: faq.dataset.faqId });
        return;
      }

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.includes("wa.me/") || href.includes("api.whatsapp.com/")) {
        const location = link.dataset.contactLocation
          ?? link.dataset.ctaLocation
          ?? (link.closest("header") ? "header" : link.closest("footer") ? "footer" : "body");
        // page_path, lang y page_type entran por captureEvent / captureGaEvent.
        const properties = {
          channel: "whatsapp",
          location,
          cta_location: link.dataset.ctaLocation ?? location,
          cta_section: link.dataset.ctaSection ?? null,
        };
        captureEvent("whatsapp_click", properties);
        captureGaEvent("whatsapp_click", properties);
      }
      const channel = link.dataset.contactChannel;
      if (link.dataset.postSlug && link.dataset.postCategory && /^\/(?:en\/)?blog\/[^/]+\/?$/.test(href)) {
        captureEvent("blog_post_click", {
          post_slug: link.dataset.postSlug,
          post_category: link.dataset.postCategory,
          click_target: link.closest("h2") ? "title" : "read_more",
        });
      } else if (channel && link.dataset.contactLocation
        && ((channel === "email" && href.startsWith("mailto:"))
          || (channel === "phone" && href.startsWith("tel:"))
          || (channel === "whatsapp" && href.includes("wa.me/")))) {
        captureEvent("contact_click", { channel, location: link.dataset.contactLocation });
      } else if (link.dataset.serviceSlug && /^\/(?:en\/)?servicios\//.test(href)) {
        const slug = link.dataset.serviceSlug;
        rememberServiceInterest(slug);
        captureEvent("service_interest_click", {
          service_slug: slug,
          location: link.dataset.ctaLocation ?? (link.closest("header") ? "header" : link.closest("footer") ? "footer" : "body"),
        });
      } else if (link.dataset.caseSlug && /^\/(?:en\/)?casos\/[^/]+\/?$/.test(href)) {
        captureEvent("case_interest_click", { case_slug: link.dataset.caseSlug });
      } else if (link.dataset.ctaId && link.dataset.ctaLocation && /^\/(?:en\/)?contacto\/?$/.test(href)) {
        rememberEntryCta(link.dataset.ctaId);
        captureEvent("cta_diagnostico_click", {
          cta_id: link.dataset.ctaId,
          cta_location: link.dataset.ctaLocation,
          cta_section: link.dataset.ctaSection ?? null,
        });
      } else if (link.dataset.ctaLocation && /^\/(?:en\/)?cecilia\/?$/.test(href)) {
        captureEvent("cecilia_interest_click", { cta_location: link.dataset.ctaLocation });
      }
    }
    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  return null;
}

export function PostHogProvider() {
  return <PageviewTracker />;
}

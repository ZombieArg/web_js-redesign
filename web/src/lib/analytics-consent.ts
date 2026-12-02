import posthog from "posthog-js";
import { GA_MEASUREMENT_ID, POSTHOG_KEY } from "@/lib/constants";
import { hasAnalyticsConsent } from "@/lib/consent";
import { clearPersistedAttribution, flushAttribution } from "@/lib/tracking";

const VENDOR_COOKIE = /^(?:_fbp|_fbc|fr|ph_.+|__ph_.+|_ga(?:_.+)?|_gid|_gat(?:_.+)?|_gcl_.+)$/;
const META_STORAGE_KEYS = ["lastExternalReferrer", "lastExternalReferrerTime"];

function gaDisableKey() {
  return `ga-disable-${GA_MEASUREMENT_ID}`;
}

function setGaDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[gaDisableKey()] = disabled;
}

function expireCookie(name: string) {
  const host = window.location.hostname;
  const domains = new Set<string | undefined>([undefined, host]);
  if (host.includes(".")) domains.add(`.${host}`);
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  for (const domain of domains) {
    const domainAttr = domain ? `; domain=${domain}` : "";
    document.cookie = `${name}=; Max-Age=0; path=/${domainAttr}${secure}`;
  }
}

function isVendorStorageKey(key: string) {
  return key.startsWith("ph_") || key.startsWith("__ph_") || key.includes("posthog")
    || key.startsWith("_ga") || key.startsWith("_gcl");
}

/** Borra cookies y almacenamiento de Meta, PostHog y GA4. No toca dv_consent. */
export function clearVendorTrackingStorage() {
  if (typeof window === "undefined") return;
  try {
    const names = document.cookie
      .split(";")
      .map((part) => part.split("=")[0]?.trim())
      .filter((name): name is string => !!name && VENDOR_COOKIE.test(name));
    for (const name of names) expireCookie(name);
  } catch {
    // Sin acceso a document.cookie el sitio sigue usable.
  }

  for (const store of [window.localStorage, window.sessionStorage]) {
    try {
      const keys: string[] = [];
      for (let index = 0; index < store.length; index += 1) {
        const key = store.key(index);
        if (key && isVendorStorageKey(key)) keys.push(key);
      }
      for (const key of keys) store.removeItem(key);
      if (store === window.localStorage) {
        for (const key of META_STORAGE_KEYS) store.removeItem(key);
      }
    } catch {
      // Storage puede estar bloqueado.
    }
  }
  clearPersistedAttribution();
}

/**
 * Corta PostHog y GA4 y borra lo que hayan guardado.
 * No llama a set_config: eso puede volver a pedir flags o surveys.
 */
export function stopVendorCapture() {
  if (typeof window === "undefined") return;
  setGaDisabled(true);
  if (typeof window.fbq === "function") {
    window.fbq("consent", "revoke");
  }
  if (POSTHOG_KEY && posthog.__loaded) {
    try {
      posthog.config.capture_pageleave = false;
      posthog.config.autocapture = false;
      posthog.config.disable_persistence = true;
      posthog.opt_out_capturing();
    } catch {
      // Si PostHog no llega a cortar, igual se borra el almacenamiento.
    }
  }
  clearVendorTrackingStorage();
}

/** Aplica el consentimiento actual. No inicia la grabación de sesiones. */
export function applyAnalyticsConsent() {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) {
    stopVendorCapture();
    return;
  }
  setGaDisabled(false);
  if (typeof window.fbq === "function") {
    window.fbq("consent", "grant");
  }
  flushAttribution();
  if (POSTHOG_KEY && posthog.__loaded) {
    posthog.set_config({
      persistence: "localStorage+cookie",
      disable_persistence: false,
      disable_session_recording: true,
      capture_pageleave: true,
    });
  }
}

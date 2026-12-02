"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID } from "@/lib/constants";
import { hasAnalyticsConsent, subscribeConsent } from "@/lib/consent";

let lastPageViewKey = "";

/**
 * GA4 solo entra al DOM con dv_consent === "granted".
 * send_page_view va en false: el page_view inicial y los de la navegación
 * del App Router se mandan a mano para no duplicar el primero.
 * Si el stream tiene activo el pageview por historial, GA4 suma otro
 * en la navegación; el manual se manda igual.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [granted, setGranted] = useState(hasAnalyticsConsent);

  useEffect(() => subscribeConsent(() => {
    setGranted(hasAnalyticsConsent());
  }), []);

  useEffect(() => {
    if (!granted) {
      lastPageViewKey = "";
      return;
    }
    const query = searchParams.toString();
    const page_path = pathname + (query ? `?${query}` : "");
    let cancelled = false;
    let timer = 0;
    let attempts = 0;
    const attempt = () => {
      if (cancelled) return;
      if (typeof window.gtag !== "function") {
        attempts += 1;
        if (attempts > 100) return;
        timer = window.setTimeout(attempt, 50);
        return;
      }
      if (lastPageViewKey === page_path) return;
      lastPageViewKey = page_path;
      window.gtag("event", "page_view", {
        page_path,
        page_location: window.location.origin + page_path,
        page_title: document.title,
        send_to: GA_MEASUREMENT_ID,
      });
    };
    attempt();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [granted, pathname, searchParams]);

  if (!granted) return null;

  // Un solo inline: deja el dataLayer armado y recién ahí inserta gtag.js.
  return (
    <Script id="ga4" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config','${GA_MEASUREMENT_ID}',{send_page_view:false});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';document.head.appendChild(s);`}
    </Script>
  );
}

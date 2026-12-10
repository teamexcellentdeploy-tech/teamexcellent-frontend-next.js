"use client";

import { useEffect } from "react";

const GA_ID = "G-3CY2B4G2M8";

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  const w = window as Window & {
    gtag?: (...args: unknown[]) => void;
  };
  w.gtag?.("event", eventName, params);
}

export default function GoogleAnalytics() {
  useEffect(() => {
    let loaded = false;

    const loadGtag = () => {
      if (loaded) return;
      loaded = true;
      cleanup();

      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      script.async = true;
      document.head.appendChild(script);

      const w = window as Window & {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
      };
      w.dataLayer = w.dataLayer || [];
      function gtag(...args: unknown[]) {
        w.dataLayer!.push(args);
      }
      w.gtag = gtag;
      gtag("js", new Date());
      gtag("config", GA_ID);
    };

    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ];
    events.forEach((evt) =>
      window.addEventListener(evt, loadGtag, { once: true, passive: true })
    );

    const timer = setTimeout(loadGtag, 4500);

    function cleanup() {
      clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, loadGtag));
    }

    return cleanup;
  }, []);

  return null;
}

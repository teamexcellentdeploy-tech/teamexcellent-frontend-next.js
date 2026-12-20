import { trackMetaLead } from "./metaPixel";

type TrackingWindow = Window & { dataLayer?: unknown[] };

const containerId = process.env.NEXT_PUBLIC_GTM_ID;
let tagManagerInitialized = false;

export function loadTematTagManager() {
  const tracking = window as TrackingWindow;
  if (!tagManagerInitialized && containerId && /^GTM-[A-Z0-9]+$/.test(containerId)) {
    tagManagerInitialized = true;
    (tracking.dataLayer ??= []).push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
    document.head.appendChild(script);
  }
}

export function trackTematRegistration() {
  const tracking = window as TrackingWindow;
  (tracking.dataLayer ??= []).push({
    event: "te_mat_registration_success",
    form_name: "te_mat_scholarship",
  });
  trackMetaLead();
}

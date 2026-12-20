type MetaPixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: MetaPixel;
  loaded: boolean;
  version: string;
};

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  fbq?: MetaPixel;
  _fbq?: MetaPixel;
};

const configuredPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "1574025073823257";
const pixelId = /^\d+$/.test(configuredPixelId) ? configuredPixelId : undefined;
export { pixelId as tematMetaPixelId };
const containerId = process.env.NEXT_PUBLIC_GTM_ID;
let pixelInitialized = false;
let tagManagerInitialized = false;

function getMetaPixel() {
  if (!pixelId) return;

  const tracking = window as TrackingWindow;
  if (!tracking.fbq) {
    const pixel = function (...args: unknown[]) {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue.push(args);
    } as MetaPixel;

    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = "2.0";
    tracking.fbq = pixel;
    tracking._fbq ??= pixel;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  if (!pixelInitialized) {
    pixelInitialized = true;
    tracking.fbq("set", "autoConfig", false, pixelId);
    tracking.fbq("init", pixelId);
  }

  return tracking.fbq;
}

export function trackTematPageView() {
  const tracking = window as TrackingWindow;
  if (!tagManagerInitialized && containerId && /^GTM-[A-Z0-9]+$/.test(containerId)) {
    tagManagerInitialized = true;
    (tracking.dataLayer ??= []).push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
    document.head.appendChild(script);
  }

  getMetaPixel()?.("trackSingle", pixelId, "PageView");
}

export function trackTematRegistration() {
  const tracking = window as TrackingWindow;
  (tracking.dataLayer ??= []).push({
    event: "te_mat_registration_success",
    form_name: "te_mat_scholarship",
  });
  getMetaPixel()?.("trackSingle", pixelId, "Lead");
}

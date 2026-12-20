type MetaPixelWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  metaPixelLastPage?: string;
};

const configuredPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "1574025073823257";
export const metaPixelId = /^\d+$/.test(configuredPixelId) ? configuredPixelId : undefined;

export const metaPixelScript = `
  (function (w, d) {
    var id = ${JSON.stringify(metaPixelId)};
    if (!w.fbq) {
      var pixel = w.fbq = function () {
        if (pixel.callMethod) pixel.callMethod.apply(pixel, arguments);
        else pixel.queue.push(arguments);
      };
      if (!w._fbq) w._fbq = pixel;
      pixel.push = pixel;
      pixel.loaded = true;
      pixel.version = "2.0";
      pixel.queue = [];
      var script = d.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      d.head.appendChild(script);
    }

    w.fbq("set", "autoConfig", false, id);
    w.fbq("init", id);
    w.metaPixelLastPage = w.location.pathname;
    w.fbq("trackSingle", id, "PageView");
  })(window, document);
`;

export function trackMetaPageView() {
  const tracking = window as MetaPixelWindow;
  const pathname = window.location.pathname;
  if (!metaPixelId || !tracking.fbq || tracking.metaPixelLastPage === pathname) return;

  tracking.metaPixelLastPage = pathname;
  tracking.fbq("trackSingle", metaPixelId, "PageView");
}

export function trackMetaLead() {
  if (metaPixelId) {
    (window as MetaPixelWindow).fbq?.("trackSingle", metaPixelId, "Lead");
  }
}

"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackTematPageView } from "@/lib/tematCampaignTracking";

export default function CampaignTracking() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackTematPageView();
  }, [pathname]);

  return null;
}

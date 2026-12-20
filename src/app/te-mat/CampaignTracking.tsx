"use client";

import { useEffect } from "react";
import { loadTematTagManager } from "@/lib/tematCampaignTracking";

export default function CampaignTracking() {
  useEffect(loadTematTagManager, []);

  return null;
}

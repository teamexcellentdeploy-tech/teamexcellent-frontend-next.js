"use client";

import { useRouter } from "next/navigation";
import TematRegistrationFields from "@/components/TematRegistrationFields";
import { trackTematRegistration } from "@/lib/tematCampaignTracking";

export default function CampaignForm() {
  const router = useRouter();

  function completeRegistration() {
    try {
      trackTematRegistration();
    } catch (error) {
      console.error("TE-MAT conversion tracking failed:", error);
    } finally {
      router.replace("/te-mat/thank-you");
    }
  }

  return (
    <TematRegistrationFields
      className="space-y-4"
      onSuccess={completeRegistration}
      source="Landing Page"
    />
  );
}

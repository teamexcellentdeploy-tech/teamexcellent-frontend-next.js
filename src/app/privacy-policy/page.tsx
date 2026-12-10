import type { Metadata } from "next";
import PrivacyPolicyView from "@/components/pages/PrivacyPolicyView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Team Excellent Career Institute",
  description: "Privacy Policy of Team Excellent Career Institute. We are committed to protecting your privacy and ensuring transparency in how we handle your personal information.",
  
  path: "/privacy-policy",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/privacy-policy",
    title: "Privacy Policy | Team Excellent Career Institute",
    description:
      "Privacy Policy of Team Excellent Career Institute. We are committed to protecting your privacy and ensuring transparency in how we handle your personal information.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <PrivacyPolicyView />
    </>
  );
}

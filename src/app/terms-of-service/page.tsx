import type { Metadata } from "next";
import TermsOfServiceView from "@/components/pages/TermsOfServiceView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service | Team Excellent Career Institute",
  description: "Terms of Service for Team Excellent Career Institute. By accessing our website or enrolling in our courses, you agree to these terms.",
  
  path: "/terms-of-service",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/terms-of-service",
    title: "Terms of Service | Team Excellent Career Institute",
    description:
      "Terms of Service for Team Excellent Career Institute. By accessing our website or enrolling in our courses, you agree to these terms.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Terms of Service", path: "/terms-of-service" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <TermsOfServiceView />
    </>
  );
}

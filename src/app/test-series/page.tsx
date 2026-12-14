import type { Metadata } from "next";
import TestSeriesView from "@/components/pages/TestSeriesView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { SITE_URL, buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "All India CBT Test Series 2026 | JEE & NEET Mock Tests - Team Excellent Patna",
  description: "Accelerate your preparation with NTA computer-based mock test series for JEE Main, JEE Advanced, and NEET UG at Team Excellent Patna. Detailed performance analytics, rank predictors, and video solutions.",
  keywords: "jee test series patna, neet mock test patna, cbt test series bihar, online mock tests for engineering, medical test series saketpuri, nta mock exam test center",
  path: "/test-series",
});

export default function Page() {
  const serviceNode = {
    "@type": "Service",
    "@id": `${SITE_URL}/test-series#service`,
    name: "CBT Test Series",
    serviceType: "JEE and NEET mock testing",
    url: `${SITE_URL}/test-series`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const nodes = buildPageGraph({
    path: "/test-series",
    title: "CBT Test Series",
    description:
      "Practice tests and exam simulations for JEE and NEET candidates.",
    mainEntity: { "@id": `${SITE_URL}/test-series#service` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CBT Test Series", path: "/test-series" },
    ],
    extraNodes: [serviceNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <TestSeriesView />
    </>
  );
}

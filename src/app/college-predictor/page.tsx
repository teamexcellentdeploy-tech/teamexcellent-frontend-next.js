import type { Metadata } from "next";
import CollegePredictorView from "@/components/pages/CollegePredictorView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "JEE & NEET College Predictor 2026 | Predict IIT, NIT & AIIMS Admission - Team Excellent",
  description:
    "Find eligible IITs, NITs, IIITs, AIIMS, and Government Medical Colleges based on your JEE or NEET rank and category with Team Excellent's College Predictor.",
  keywords:
    "JEE college predictor 2026, NEET college predictor 2026, IIT NIT predictor, AIIMS medical college predictor",
  path: "/college-predictor",
});

export default function CollegePredictorPage() {
  const webAppSchema = {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/college-predictor#app`,
    name: "Team Excellent JEE & NEET College Predictor",
    url: `${SITE_URL}/college-predictor`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const nodes = buildPageGraph({
    path: "/college-predictor",
    title:
      "JEE & NEET College Predictor 2026 | Predict IIT, NIT & AIIMS Admission - Team Excellent",
    description:
      "Find eligible IITs, NITs, IIITs, AIIMS, and Government Medical Colleges based on your JEE or NEET rank and category with Team Excellent's College Predictor.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "College Predictor", path: "/college-predictor" },
    ],
    extraNodes: [webAppSchema],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <CollegePredictorView />
    </>
  );
}

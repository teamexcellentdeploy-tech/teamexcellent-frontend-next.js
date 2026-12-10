import type { Metadata } from "next";
import RankPredictorView from "@/components/pages/RankPredictorView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "JEE & NEET Rank Predictor 2026 | Calculate Marks vs Rank - Team Excellent",
  description:
    "Estimate your JEE Main percentile, JEE Advanced rank, or NEET UG All India Rank using Team Excellent's free Rank Predictor tool.",
  keywords:
    "JEE Main rank predictor 2026, NEET rank predictor 2026, marks vs percentile calculator, Team Excellent Patna",
  path: "/rank-predictor",
});

export default function RankPredictorPage() {
  const webAppSchema = {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/rank-predictor#app`,
    name: "Team Excellent JEE & NEET Rank Predictor",
    url: `${SITE_URL}/rank-predictor`,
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
    path: "/rank-predictor",
    title:
      "JEE & NEET Rank Predictor 2026 | Calculate Marks vs Rank - Team Excellent",
    description:
      "Estimate your JEE Main percentile, JEE Advanced rank, or NEET UG All India Rank using Team Excellent's free Rank Predictor tool.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Rank Predictor", path: "/rank-predictor" },
    ],
    extraNodes: [webAppSchema],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <RankPredictorView />
    </>
  );
}

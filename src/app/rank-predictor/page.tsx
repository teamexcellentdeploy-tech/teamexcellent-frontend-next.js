import type { Metadata } from "next";
import RankPredictorView from "@/components/pages/RankPredictorView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
  buildWebAppNode,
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
  const name = "JEE & NEET Rank Predictor";
  const description =
    "Estimate an All India Rank using expected marks or a percentile.";

  const nodes = buildPageGraph({
    path: "/rank-predictor",
    title: name,
    description,
    mainEntity: { "@id": `${SITE_URL}/rank-predictor#application` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name, path: "/rank-predictor" },
    ],
    extraNodes: [
      buildWebAppNode({
        path: "/rank-predictor",
        name,
        description,
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <RankPredictorView />
    </>
  );
}

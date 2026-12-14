import type { Metadata } from "next";
import CollegePredictorView from "@/components/pages/CollegePredictorView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
  buildWebAppNode,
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
  const name = "JEE & NEET College Predictor";
  const description =
    "Explore possible engineering or medical college options using past counselling cutoffs.";

  const nodes = buildPageGraph({
    path: "/college-predictor",
    title: name,
    description,
    mainEntity: { "@id": `${SITE_URL}/college-predictor#application` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name, path: "/college-predictor" },
    ],
    extraNodes: [
      buildWebAppNode({
        path: "/college-predictor",
        name,
        description,
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <CollegePredictorView />
    </>
  );
}

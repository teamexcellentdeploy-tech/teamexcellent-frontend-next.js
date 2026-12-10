import type { Metadata } from "next";
import ResultView from "@/components/pages/ResultView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { JEE_ACHIEVERS, NEET_ACHIEVERS } from "@/lib/toppersData";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Examination Results | Team Excellent Career Institute",
  description: "Check your competitive exam results, mock tests, and performance reports at Team Excellent Career Institute Patna.",
  
  path: "/result",
});

export default function Page() {
  const allToppers = [...JEE_ACHIEVERS, ...NEET_ACHIEVERS];
  const itemListNode = {
    "@type": "ItemList",
    name: "Team Excellent IIT-JEE & NEET-UG Achievers",
    numberOfItems: allToppers.length,
    itemListElement: allToppers.map((student, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${student.name} — ${student.college} (${student.exam})`,
    })),
  };

  const nodes = buildPageGraph({
    path: "/result",
    title: "Examination Results | Team Excellent Career Institute",
    description:
      "Check your competitive exam results, mock tests, and performance reports at Team Excellent Career Institute Patna.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Results & Achievers", path: "/result" },
    ],
    extraNodes: [itemListNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <ResultView />
    </>
  );
}

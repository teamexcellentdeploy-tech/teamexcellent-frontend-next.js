import type { Metadata } from "next";
import NeetResultView from "@/components/pages/NeetResultView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_ACHIEVERS } from "@/lib/toppersData";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET UG Results & Top Score Tallies | Team Excellent Patna",
  description: "Verified NEET-UG medical college selections from Team Excellent Career Institute, Patna, including AIIMS, PMCH, DMCH, and NMCH.",
  
  path: "/result/neet",
});

export default function Page() {
  const itemListNode = {
    "@type": "ItemList",
    name: "Team Excellent NEET-UG Achievers",
    numberOfItems: NEET_ACHIEVERS.length,
    itemListElement: NEET_ACHIEVERS.map((student, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${student.name} — ${student.college}`,
    })),
  };

  const nodes = buildPageGraph({
    path: "/result/neet",
    title: "NEET UG Results & Top Score Tallies | Team Excellent Patna",
    description:
      "Verified NEET-UG medical college selections from Team Excellent Career Institute, Patna, including AIIMS, PMCH, DMCH, and NMCH.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Results & Achievers", path: "/result" },
      { name: "NEET UG Results", path: "/result/neet" },
    ],
    extraNodes: [itemListNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetResultView />
    </>
  );
}

import type { Metadata } from "next";
import JeeResultView from "@/components/pages/JeeResultView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { JEE_ACHIEVERS } from "@/lib/toppersData";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "IIT-JEE Results & Selection Tallies | Team Excellent Patna",
  description: "Verified IIT-JEE Main and Advanced selections from Team Excellent Career Institute, Patna, including IITs, IIITs, and NITs.",
  
  path: "/result/jee",
});

export default function Page() {
  const itemListNode = {
    "@type": "ItemList",
    name: "Team Excellent IIT-JEE Achievers",
    numberOfItems: JEE_ACHIEVERS.length,
    itemListElement: JEE_ACHIEVERS.map((student, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${student.name} — ${student.college}`,
    })),
  };

  const nodes = buildPageGraph({
    path: "/result/jee",
    title: "IIT-JEE Results & Selection Tallies | Team Excellent Patna",
    description:
      "Verified IIT-JEE Main and Advanced selections from Team Excellent Career Institute, Patna, including IITs, IIITs, and NITs.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Results & Achievers", path: "/result" },
      { name: "IIT-JEE Results", path: "/result/jee" },
    ],
    extraNodes: [itemListNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeResultView />
    </>
  );
}

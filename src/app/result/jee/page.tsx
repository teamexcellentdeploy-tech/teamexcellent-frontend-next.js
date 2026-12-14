import type { Metadata } from "next";
import JeeResultView from "@/components/pages/JeeResultView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { JEE_RESULT_FAQS } from "@/lib/extraFaqs";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "IIT-JEE Results & Selection Tallies | Team Excellent Patna",
  description: "Verified IIT-JEE Main and Advanced selections from Team Excellent Career Institute, Patna, including IITs, IIITs, and NITs.",
  
  path: "/result/jee",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/result/jee",
    title: "IIT-JEE Results & Top Rankers",
    description: "IIT-JEE classroom results and student selections.",
    webPageType: "CollectionPage",
    about: { "@type": "Thing", name: "IIT-JEE results" },
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Examination Results & Classroom Achievers",
        path: "/result",
      },
      { name: "IIT-JEE Results & Top Rankers", path: "/result/jee" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeResultView />
    </>
  );
}

import type { Metadata } from "next";
import NeetResultView from "@/components/pages/NeetResultView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_RESULT_FAQS } from "@/lib/extraFaqs";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET UG Results & Top Score Tallies | Team Excellent Patna",
  description: "Verified NEET-UG medical college selections from Team Excellent Career Institute, Patna, including AIIMS, PMCH, DMCH, and NMCH.",
  
  path: "/result/neet",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/result/neet",
    title: "NEET UG Results & Medical Rankers",
    description: "NEET UG classroom results and medical college selections.",
    webPageType: "CollectionPage",
    about: { "@type": "Thing", name: "NEET UG results" },
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Examination Results & Classroom Achievers",
        path: "/result",
      },
      { name: "NEET UG Results & Medical Rankers", path: "/result/neet" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetResultView />
    </>
  );
}

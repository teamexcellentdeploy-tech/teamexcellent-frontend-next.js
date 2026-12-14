import type { Metadata } from "next";
import ResultView from "@/components/pages/ResultView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { SITE_URL, buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Examination Results | Team Excellent Career Institute",
  description: "Check your competitive exam results, mock tests, and performance reports at Team Excellent Career Institute Patna.",
  
  path: "/result",
});

export default function Page() {
  const title = "Examination Results & Classroom Achievers";
  const description =
    "Institute results and classroom achievers for IIT-JEE and NEET UG.";

  const itemListNode = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/result#list`,
    name: title,
    numberOfItems: 2,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "WebPage",
          "@id": `${SITE_URL}/result/jee#webpage`,
          name: "IIT-JEE Results & Top Rankers",
          url: `${SITE_URL}/result/jee`,
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "WebPage",
          "@id": `${SITE_URL}/result/neet#webpage`,
          name: "NEET UG Results & Medical Rankers",
          url: `${SITE_URL}/result/neet`,
        },
      },
    ],
  };

  const nodes = buildPageGraph({
    path: "/result",
    title,
    description,
    webPageType: "CollectionPage",
    mainEntity: { "@id": `${SITE_URL}/result#list` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: title, path: "/result" },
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

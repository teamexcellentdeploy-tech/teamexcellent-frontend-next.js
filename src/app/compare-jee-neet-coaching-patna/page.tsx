import CompareCoachingView from "@/components/pages/CompareCoachingView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildPageMetadata,
  buildPageGraph,
  SITE_URL,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Compare JEE & NEET Coaching in Patna (2027 Guide) | Team Excellent",
  description:
    "Compare small-batch Patna classroom coaching vs large national chains and online apps on batch size, daily doubt support, test series, and TE-MAT scholarships.",
  path: "/compare-jee-neet-coaching-patna",
  keywords:
    "compare JEE coaching in Patna, compare NEET coaching in Patna, Team Excellent vs large coaching chains, offline vs online coaching Patna, best coaching batch size Patna",
});

export default function CompareCoachingPage() {
  const itemListSchema = {
    "@type": "ItemList",
    name: "JEE & NEET Coaching Models Compared in Patna (2027)",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: 3,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Team Excellent Career Institute (Small-Batch Classroom, Patna)",
        url: `${SITE_URL}/best-jee-coaching-in-patna`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "NEET-UG Classroom Program at Team Excellent, Patna",
        url: `${SITE_URL}/best-neet-coaching-in-patna`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "TE-MAT Scholarship & Admission Test",
        url: `${SITE_URL}/scholarship`,
      },
    ],
  };

  const nodes = buildPageGraph({
    path: "/compare-jee-neet-coaching-patna",
    title: "Compare JEE & NEET Coaching in Patna (2027 Guide) | Team Excellent",
    description:
      "Compare small-batch Patna classroom coaching vs large national chains and online apps on batch size, daily doubt support, test series, and TE-MAT scholarships.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Compare Coaching in Patna",
        path: "/compare-jee-neet-coaching-patna",
      },
    ],
    extraNodes: [itemListSchema],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <CompareCoachingView />
    </>
  );
}

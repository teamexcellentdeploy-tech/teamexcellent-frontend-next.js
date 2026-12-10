import CompareCoachingView from "@/components/pages/CompareCoachingView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildPageMetadata,
  buildPageGraph,
  buildFaqSchema,
  SITE_URL,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Compare JEE & NEET Coaching in Patna (2027 Guide) | Team Excellent",
  description:
    "Compare small-batch Patna classroom coaching vs large national chains and online apps on batch size, daily doubt support, test series, and T-MAT scholarships.",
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
        name: "T-MAT Scholarship & Admission Test",
        url: `${SITE_URL}/scholarship`,
      },
    ],
  };

  const faqSchema = buildFaqSchema([
    {
      question:
        "How should I compare JEE and NEET coaching institutes in Patna before paying fees?",
      answer:
        "Attend at least two free demo classes, ask for the written maximum batch size, verify which faculty member will teach your batch all year, inspect a sample test analysis report, and get the full fee and refund policy in writing.",
    },
    {
      question:
        "Is a smaller batch in Patna better than a large national coaching batch?",
      answer:
        "For most Class 11, Class 12, and dropper students, a 35–45 student batch provides better daily accountability, faster doubt resolution, and fewer backlogs.",
    },
    {
      question:
        "Can I attend a free demo class at Team Excellent before deciding?",
      answer:
        "Yes. Students and parents can book a free demo class and visit our Saketpuri / Bajar Samiti campus in Patna (near NMCH) to inspect classrooms, review study material, and speak directly with faculty.",
    },
    {
      question:
        "How does the T-MAT scholarship compare to other admission tests?",
      answer:
        "T-MAT (Team Excellent Mentorship & Admission Test) has free registration in both online and offline modes and awards up to 100% tuition fee waivers based on merit.",
    },
  ]);

  const nodes = buildPageGraph({
    path: "/compare-jee-neet-coaching-patna",
    title: "Compare JEE & NEET Coaching in Patna (2027 Guide) | Team Excellent",
    description:
      "Compare small-batch Patna classroom coaching vs large national chains and online apps on batch size, daily doubt support, test series, and T-MAT scholarships.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Compare Coaching in Patna",
        path: "/compare-jee-neet-coaching-patna",
      },
    ],
    extraNodes: [itemListSchema, faqSchema],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <CompareCoachingView />
    </>
  );
}

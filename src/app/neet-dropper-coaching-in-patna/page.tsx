import type { Metadata } from "next";
import NeetDroppersView from "@/components/pages/NeetDroppersView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_DROPPER_FAQS } from "@/lib/neetDropperFaqs";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET Dropper Coaching in Patna (2027 Repeater Batch) | Team Excellent",
  description:
    "1-year NEET-UG dropper & repeater classroom batch in Saketpuri, Patna. Small 35–45 batches, full Class 11 & 12 NCERT mastery, 50+ OMR mocks, daily doubt desk & T-MAT scholarship.",
  keywords:
    "NEET dropper coaching in Patna, NEET repeater batch Patna, 1 year NEET coaching Patna, best NEET dropper institute Patna, NEET UG target batch Saketpuri",
  path: "/neet-dropper-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/neet-dropper-coaching-in-patna",
    title: "NEET Dropper Coaching in Patna (2027 Repeater Batch) | Team Excellent",
    description:
      "1-year NEET-UG dropper & repeater classroom batch in Saketpuri, Patna. Small 35–45 batches, full Class 11 & 12 NCERT mastery, 50+ OMR mocks, daily doubt desk & T-MAT scholarship.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Best NEET Coaching in Patna",
        path: "/best-neet-coaching-in-patna",
      },
      {
        name: "NEET Dropper Coaching in Patna",
        path: "/neet-dropper-coaching-in-patna",
      },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "1-Year NEET-UG Dropper & Repeater Batch in Patna",
        description:
          "Intensive 1-year offline classroom coaching for Class 12 passout NEET-UG aspirants in Patna, covering Class 11 & 12 NCERT Physics, Chemistry, and Biology with 50+ OMR mock tests and daily 1-on-1 doubt support.",
        path: "/neet-dropper-coaching-in-patna",
        educationalLevel: "Class 12 Passout / NEET-UG Repeater",
      }),
      buildFaqSchema(NEET_DROPPER_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetDroppersView />
    </>
  );
}

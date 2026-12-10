import type { Metadata } from "next";
import NeetClass12View from "@/components/pages/NeetClass12View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_CLASS_12_FAQS } from "@/lib/neetFaqs";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET Coaching for Class 12 in Patna | 1-Year Target Batch - Team Excellent",
  description: "1-Year Class 12 NEET-UG coaching in Patna combining 12th Board alignment with NCERT Physics, Chemistry, and Biology drills and weekly OMR mock tests.",
  keywords: "neet class 12 coaching in patna, class 12 neet preparation patna, best medical coaching for class 12 in patna, neet 1 year target batch patna, team excellent neet, neet coaching patna",
  path: "/neet-class-12-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/neet-class-12-in-patna",
    title: "NEET Coaching for Class 12 in Patna | 1-Year Target Batch - Team Excellent",
    description:
      "1-Year Class 12 NEET-UG coaching in Patna combining 12th Board alignment with NCERT Physics, Chemistry, and Biology drills and weekly OMR mock tests.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Best NEET Coaching in Patna", path: "/best-neet-coaching-in-patna" },
      { name: "NEET Coaching for Class 12 in Patna", path: "/neet-class-12-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "1-Year NEET Coaching for Class 12",
        description:
          "1-Year Class 12 NEET-UG coaching in Patna combining 12th Board alignment with NCERT Physics, Chemistry, and Biology drills and weekly OMR mock tests.",
        path: "/neet-class-12-in-patna",
        educationalLevel: "Class 12 (1-Year Classroom)",
      }),
      buildFaqSchema(NEET_CLASS_12_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetClass12View />
    </>
  );
}

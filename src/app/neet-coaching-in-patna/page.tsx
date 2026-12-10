import type { Metadata } from "next";
import NeetClass11View from "@/components/pages/NeetClass11View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_CLASS_11_FAQS } from "@/lib/neetFaqs";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET Coaching in Patna | Top Medical UG Institute - Team Excellent",
  description: "Looking for the best NEET coaching in Patna? Team Excellent offers premier NEET UG medical entrance preparation with expert biology & chemistry mentors, regular NTA-pattern mock tests, and personalized guidance.",
  keywords: "neet coaching in patna, best neet coaching in patna, medical coaching patna, neet preparation institute in patna, team excellent patna, neet dropper batch patna, biology coaching patna",
  path: "/neet-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/neet-coaching-in-patna",
    title: "NEET Coaching in Patna | Top Medical UG Institute - Team Excellent",
    description:
      "Looking for the best NEET coaching in Patna? Team Excellent offers premier NEET UG medical entrance preparation with expert biology & chemistry mentors, regular NTA-pattern mock tests, and personalized guidance.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Best NEET Coaching in Patna", path: "/best-neet-coaching-in-patna" },
      { name: "NEET Coaching in Patna (Class 11)", path: "/neet-coaching-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "2-Year NEET Coaching for Class 11",
        description:
          "Looking for the best NEET coaching in Patna? Team Excellent offers premier NEET UG medical entrance preparation with expert biology & chemistry mentors, regular NTA-pattern mock tests, and personalized guidance.",
        path: "/neet-coaching-in-patna",
        educationalLevel: "Class 11 (2-Year Classroom)",
      }),
      buildFaqSchema(NEET_CLASS_11_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetClass11View />
    </>
  );
}

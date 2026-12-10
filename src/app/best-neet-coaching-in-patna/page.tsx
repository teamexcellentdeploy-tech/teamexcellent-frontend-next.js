import type { Metadata } from "next";
import NeetView from "@/components/pages/NeetView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { BEST_NEET_FAQS } from "@/lib/neetFaqs";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Best NEET Coaching in Patna | Top Medical Institute - Team Excellent",
  description: "Looking for the best NEET coaching in Patna? Team Excellent Career Institute offers top NEET UG medical entrance coaching with doctor faculty, NCERT mastery, proven AIIMS/PMCH selections, small batches & scholarship.",
  keywords: "best neet coaching in patna, best coaching for neet in patna, neet coaching in patna, best institute for neet in patna, top neet coaching in bihar, neet medical coaching patna, patna neet coaching fees, neet preparation institute in patna, Team Excellent Patna, medical entrance coaching Patna",
  path: "/best-neet-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/best-neet-coaching-in-patna",
    title: "Best NEET Coaching in Patna | Top Medical Institute - Team Excellent",
    description:
      "Looking for the best NEET coaching in Patna? Team Excellent Career Institute offers top NEET UG medical entrance coaching with doctor faculty, NCERT mastery, proven AIIMS/PMCH selections, small batches & scholarship.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Best NEET Coaching in Patna", path: "/best-neet-coaching-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "NEET UG Coaching Program",
        description:
          "Looking for the best NEET coaching in Patna? Team Excellent Career Institute offers top NEET UG medical entrance coaching with doctor faculty, NCERT mastery, proven AIIMS/PMCH selections, small batches & scholarship.",
        path: "/best-neet-coaching-in-patna",
        educationalLevel: "Class 11, Class 12 & NEET Dropper",
      }),
      buildFaqSchema(BEST_NEET_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetView />
    </>
  );
}

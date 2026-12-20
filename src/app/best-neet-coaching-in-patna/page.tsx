import type { Metadata } from "next";
import NeetView from "@/components/pages/NeetView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { BEST_NEET_FAQS } from "@/lib/neetFaqs";
import {
  NEET_COURSES,
  SITE_URL,
  buildCourseListNode,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Best NEET Coaching in Patna 2027 | Team Excellent",
  description:
    "Top NEET-UG coaching in Patna with doctor faculty, NCERT mastery, 35–45 student batches, OMR mocks & up to 100% TE-MAT scholarship. Book a free demo.",
  keywords: "best neet coaching in patna, best coaching for neet in patna, neet coaching in patna, best institute for neet in patna, top neet coaching in bihar, neet medical coaching patna, patna neet coaching fees, neet preparation institute in patna, Team Excellent Patna, medical entrance coaching Patna",
  path: "/best-neet-coaching-in-patna",
});

export default function Page() {
  const title = "NEET Coaching in Patna";
  const description =
    "Overview of NEET UG coaching options in Patna for Class 11, Class 12, and dropper students.";

  const nodes = buildPageGraph({
    path: "/best-neet-coaching-in-patna",
    title,
    description,
    webPageType: "CollectionPage",
    mainEntity: { "@id": `${SITE_URL}/best-neet-coaching-in-patna#list` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: title, path: "/best-neet-coaching-in-patna" },
    ],
    extraNodes: [
      buildCourseListNode({
        path: "/best-neet-coaching-in-patna",
        name: title,
        courses: NEET_COURSES,
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetView />
    </>
  );
}

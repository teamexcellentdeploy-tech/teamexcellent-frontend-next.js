import type { Metadata } from "next";
import NeetClass12View from "@/components/pages/NeetClass12View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_CLASS_12_FAQS } from "@/lib/neetFaqs";
import {
  NEET_COURSES,
  SITE_URL,
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET Class 12 Coaching in Patna | Team Excellent",
  description:
    "1-year Class 12 NEET-UG target batch in Patna aligning Board exams with NCERT Physics, Chemistry & Biology drills and weekly OMR mock tests.",
  keywords: "neet class 12 coaching in patna, class 12 neet preparation patna, best medical coaching for class 12 in patna, neet 1 year target batch patna, team excellent neet, neet coaching patna",
  path: "/neet-class-12-in-patna",
});

export default function Page() {
  const course = NEET_COURSES[1];
  const nodes = buildPageGraph({
    path: "/neet-class-12-in-patna",
    title: course.name,
    description: course.description,
    mainEntity: { "@id": `${SITE_URL}/neet-class-12-in-patna#course` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "NEET Coaching in Patna", path: "/best-neet-coaching-in-patna" },
      { name: course.name, path: "/neet-class-12-in-patna" },
    ],
    extraNodes: [buildCourseSchema(course)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetClass12View />
    </>
  );
}

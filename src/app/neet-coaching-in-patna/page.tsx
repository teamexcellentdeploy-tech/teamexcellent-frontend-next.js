import type { Metadata } from "next";
import NeetClass11View from "@/components/pages/NeetClass11View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_CLASS_11_FAQS } from "@/lib/neetFaqs";
import {
  NEET_COURSES,
  SITE_URL,
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET Coaching in Patna (Class 11) | Team Excellent",
  description:
    "2-year NEET-UG classroom coaching in Patna for Class 11 with NCERT Biology, Physics & Chemistry mastery, OMR mock tests & daily doubt support.",
  keywords: "neet coaching in patna, best neet coaching in patna, medical coaching patna, neet preparation institute in patna, team excellent patna, neet dropper batch patna, biology coaching patna",
  path: "/neet-coaching-in-patna",
});

export default function Page() {
  const course = NEET_COURSES[0];
  const nodes = buildPageGraph({
    path: "/neet-coaching-in-patna",
    title: course.name,
    description: course.description,
    mainEntity: { "@id": `${SITE_URL}/neet-coaching-in-patna#course` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "NEET Coaching in Patna", path: "/best-neet-coaching-in-patna" },
      { name: course.name, path: "/neet-coaching-in-patna" },
    ],
    extraNodes: [buildCourseSchema(course)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetClass11View />
    </>
  );
}

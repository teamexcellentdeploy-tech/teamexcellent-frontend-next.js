import type { Metadata } from "next";
import NeetDroppersView from "@/components/pages/NeetDroppersView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { NEET_DROPPER_FAQS } from "@/lib/neetDropperFaqs";
import {
  NEET_COURSES,
  SITE_URL,
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEET Dropper Coaching in Patna | Team Excellent",
  description:
    "1-year NEET-UG dropper & repeater batch in Saketpuri, Patna with 35–45 student batches, full NCERT mastery, 50+ OMR mocks & daily doubt desk.",
  keywords:
    "NEET dropper coaching in Patna, NEET repeater batch Patna, 1 year NEET coaching Patna, best NEET dropper institute Patna, NEET UG target batch Saketpuri",
  path: "/neet-dropper-coaching-in-patna",
});

export default function Page() {
  const course = NEET_COURSES[2];
  const nodes = buildPageGraph({
    path: "/neet-dropper-coaching-in-patna",
    title: course.name,
    description: course.description,
    mainEntity: { "@id": `${SITE_URL}/neet-dropper-coaching-in-patna#course` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "NEET Coaching in Patna", path: "/best-neet-coaching-in-patna" },
      { name: course.name, path: "/neet-dropper-coaching-in-patna" },
    ],
    extraNodes: [buildCourseSchema(course)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <NeetDroppersView />
    </>
  );
}

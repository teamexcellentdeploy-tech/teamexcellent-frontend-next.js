import type { Metadata } from "next";
import JeeDroppersView from "@/components/pages/JeeDroppersView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { JEE_DROPPER_FAQS } from "@/lib/jeeDropperFaqs";
import {
  JEE_COURSES,
  SITE_URL,
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "JEE Dropper Coaching in Patna | Team Excellent",
  description:
    "1-year JEE Main & Advanced dropper batch in Patna with diagnostic topic repair, daily practice sheets, 1-on-1 doubt desk & weekly CBT mock tests.",
  
  path: "/jee-dropper-coaching-in-patna",
});

export default function Page() {
  const course = JEE_COURSES[2];
  const nodes = buildPageGraph({
    path: "/jee-dropper-coaching-in-patna",
    title: course.name,
    description: course.description,
    mainEntity: { "@id": `${SITE_URL}/jee-dropper-coaching-in-patna#course` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "JEE Coaching in Patna: Programs, Fees & How to Choose",
        path: "/best-jee-coaching-in-patna",
      },
      {
        name: course.name,
        path: "/jee-dropper-coaching-in-patna",
      },
    ],
    extraNodes: [buildCourseSchema(course)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeDroppersView />
    </>
  );
}

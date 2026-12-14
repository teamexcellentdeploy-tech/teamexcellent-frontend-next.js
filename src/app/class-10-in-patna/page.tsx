import type { Metadata } from "next";
import Class10View from "@/components/pages/Class10View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  FOUNDATION_COURSES,
  SITE_URL,
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Class 10 Foundation Course in Patna | Team Excellent",
  description: "Succeed in your Board exams and build a strong foundation for JEE/NEET with our Class 10 coaching program in Patna. Prepare for Boards, NTSE, and Olympiads.",
  
  path: "/class-10-in-patna",
});

export default function Page() {
  const course = FOUNDATION_COURSES[4];
  const nodes = buildPageGraph({
    path: "/class-10-in-patna",
    title: course.name,
    description: course.description,
    mainEntity: { "@id": `${SITE_URL}/class-10-in-patna#course` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Foundation Courses for Classes 6–10", path: "/class-6-to-10" },
      { name: course.name, path: "/class-10-in-patna" },
    ],
    extraNodes: [buildCourseSchema(course)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class10View />
    </>
  );
}

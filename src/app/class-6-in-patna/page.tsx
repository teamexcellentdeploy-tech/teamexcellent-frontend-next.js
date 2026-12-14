import type { Metadata } from "next";
import Class6View from "@/components/pages/Class6View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  FOUNDATION_COURSES,
  SITE_URL,
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Class 6 Foundation Course in Patna | Team Excellent",
  description: "Start building strong basic concepts early with our school foundation course for Class 6 in Patna. Prepare for Science, Math, and Mental Ability.",
  
  path: "/class-6-in-patna",
});

export default function Page() {
  const course = FOUNDATION_COURSES[0];
  const nodes = buildPageGraph({
    path: "/class-6-in-patna",
    title: course.name,
    description: course.description,
    mainEntity: { "@id": `${SITE_URL}/class-6-in-patna#course` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Foundation Courses for Classes 6–10", path: "/class-6-to-10" },
      { name: course.name, path: "/class-6-in-patna" },
    ],
    extraNodes: [buildCourseSchema(course)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class6View />
    </>
  );
}

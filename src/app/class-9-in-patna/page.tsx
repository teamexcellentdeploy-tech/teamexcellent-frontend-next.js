import type { Metadata } from "next";
import Class9View from "@/components/pages/Class9View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  FOUNDATION_COURSES,
  SITE_URL,
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Class 9 Foundation Course in Patna | Team Excellent",
  description: "Start building strong basic concepts early with our school foundation course for Class 9 in Patna. Prepare for Science, Math, and Mental Ability.",
  
  path: "/class-9-in-patna",
});

export default function Page() {
  const course = FOUNDATION_COURSES[3];
  const nodes = buildPageGraph({
    path: "/class-9-in-patna",
    title: course.name,
    description: course.description,
    mainEntity: { "@id": `${SITE_URL}/class-9-in-patna#course` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Foundation Courses for Classes 6–10", path: "/class-6-to-10" },
      { name: course.name, path: "/class-9-in-patna" },
    ],
    extraNodes: [buildCourseSchema(course)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class9View />
    </>
  );
}

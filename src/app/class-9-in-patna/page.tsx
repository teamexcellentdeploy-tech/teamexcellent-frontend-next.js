import type { Metadata } from "next";
import Class9View from "@/components/pages/Class9View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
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
  const nodes = buildPageGraph({
    path: "/class-9-in-patna",
    title: "Class 9 Foundation Course in Patna | Team Excellent",
    description:
      "Start building strong basic concepts early with our school foundation course for Class 9 in Patna. Prepare for Science, Math, and Mental Ability.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Foundation Courses (Class 6-10)", path: "/class-6-to-10" },
      { name: "Class 9 Foundation in Patna", path: "/class-9-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "Class 9 Foundation Course",
        description:
          "Start building strong basic concepts early with our school foundation course for Class 9 in Patna. Prepare for Science, Math, and Mental Ability.",
        path: "/class-9-in-patna",
        educationalLevel: "Class 9",
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class9View />
    </>
  );
}

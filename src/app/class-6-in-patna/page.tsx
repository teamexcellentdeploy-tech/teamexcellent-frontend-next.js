import type { Metadata } from "next";
import Class6View from "@/components/pages/Class6View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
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
  const nodes = buildPageGraph({
    path: "/class-6-in-patna",
    title: "Class 6 Foundation Course in Patna | Team Excellent",
    description:
      "Start building strong basic concepts early with our school foundation course for Class 6 in Patna. Prepare for Science, Math, and Mental Ability.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Foundation Courses (Class 6-10)", path: "/class-6-to-10" },
      { name: "Class 6 Foundation in Patna", path: "/class-6-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "Class 6 Foundation Course",
        description:
          "Start building strong basic concepts early with our school foundation course for Class 6 in Patna. Prepare for Science, Math, and Mental Ability.",
        path: "/class-6-in-patna",
        educationalLevel: "Class 6",
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class6View />
    </>
  );
}

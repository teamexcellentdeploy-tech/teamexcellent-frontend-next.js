import type { Metadata } from "next";
import Class7View from "@/components/pages/Class7View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildCourseSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Class 7 Foundation Course in Patna | Team Excellent",
  description: "Start building strong basic concepts early with our school foundation course for Class 7 in Patna. Prepare for Science, Math, and Mental Ability.",
  
  path: "/class-7-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/class-7-in-patna",
    title: "Class 7 Foundation Course in Patna | Team Excellent",
    description:
      "Start building strong basic concepts early with our school foundation course for Class 7 in Patna. Prepare for Science, Math, and Mental Ability.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Foundation Courses (Class 6-10)", path: "/class-6-to-10" },
      { name: "Class 7 Foundation in Patna", path: "/class-7-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "Class 7 Foundation Course",
        description:
          "Start building strong basic concepts early with our school foundation course for Class 7 in Patna. Prepare for Science, Math, and Mental Ability.",
        path: "/class-7-in-patna",
        educationalLevel: "Class 7",
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class7View />
    </>
  );
}

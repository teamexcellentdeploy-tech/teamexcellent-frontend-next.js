import type { Metadata } from "next";
import Class10View from "@/components/pages/Class10View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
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
  const nodes = buildPageGraph({
    path: "/class-10-in-patna",
    title: "Class 10 Foundation Course in Patna | Team Excellent",
    description:
      "Succeed in your Board exams and build a strong foundation for JEE/NEET with our Class 10 coaching program in Patna. Prepare for Boards, NTSE, and Olympiads.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Foundation Courses (Class 6-10)", path: "/class-6-to-10" },
      { name: "Class 10 Foundation in Patna", path: "/class-10-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "Class 10 Foundation & Board Course",
        description:
          "Succeed in your Board exams and build a strong foundation for JEE/NEET with our Class 10 coaching program in Patna. Prepare for Boards, NTSE, and Olympiads.",
        path: "/class-10-in-patna",
        educationalLevel: "Class 10",
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class10View />
    </>
  );
}

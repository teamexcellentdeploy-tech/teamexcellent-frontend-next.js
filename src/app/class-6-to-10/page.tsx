import type { Metadata } from "next";
import Class6to10View from "@/components/pages/Class6to10View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { CLASS_6_TO_10_FAQS } from "@/lib/extraFaqs";
import {
  FOUNDATION_COURSES,
  SITE_URL,
  buildCourseListNode,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Foundation Courses (Class 6–10) | Team Excellent Institute",
  description: "Team Excellent offers foundation courses for Class 6 to 10 students, focusing on building strong concepts in Math, Science, and logical reasoning to prepare for JEE, NEET, and Olympiads.",
  keywords: "foundation courses Patna, Team Excellent, Class 6 coaching, Class 7 coaching, Class 8 coaching, Class 9 coaching, Class 10 coaching, early IIT JEE preparation, early NEET preparation, school foundation program, Olympiad coaching Bihar",
  path: "/class-6-to-10",
});

export default function Page() {
  const title = "Foundation Courses for Classes 6–10";
  const description =
    "Class-wise classroom foundation courses for school subjects and competitive exam preparation.";

  const nodes = buildPageGraph({
    path: "/class-6-to-10",
    title,
    description,
    webPageType: "CollectionPage",
    mainEntity: { "@id": `${SITE_URL}/class-6-to-10#list` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: title, path: "/class-6-to-10" },
    ],
    extraNodes: [
      buildCourseListNode({
        path: "/class-6-to-10",
        name: title,
        courses: FOUNDATION_COURSES,
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Class6to10View />
    </>
  );
}

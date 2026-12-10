import type { Metadata } from "next";
import StudentView from "@/components/pages/StudentView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Portal | Team Excellent Career Institute",
  description:
    "Access student performance marks, test results, and academic progress at Team Excellent Career Institute's Student Portal.",
  path: "/student-portal",
});

export default function StudentPortalPage() {
  const nodes = buildPageGraph({
    path: "/student-portal",
    title: "Student Portal | Team Excellent Career Institute",
    description:
      "Access student performance marks, test results, and academic progress at Team Excellent Career Institute's Student Portal.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Portal", path: "/student-portal" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <StudentView />
    </>
  );
}

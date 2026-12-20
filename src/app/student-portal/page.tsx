import type { Metadata } from "next";
import StudentView from "@/components/pages/StudentView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
  buildWebAppNode,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Portal | Team Excellent Career Institute",
  description:
    "Access student performance marks, test results, and academic progress at Team Excellent Career Institute's Student Portal.",
  path: "/student-portal",
});

export default function StudentPortalPage() {
  const name = "AITS Online Practice & Student Scorecards";
  const description =
    "Access the AITS online practice centre and look up TE-MAT scholarship scorecards.";

  const nodes = buildPageGraph({
    path: "/student-portal",
    title: name,
    description,
    mainEntity: { "@id": `${SITE_URL}/student-portal#application` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name, path: "/student-portal" },
    ],
    extraNodes: [
      buildWebAppNode({
        path: "/student-portal",
        name,
        description,
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <StudentView />
    </>
  );
}

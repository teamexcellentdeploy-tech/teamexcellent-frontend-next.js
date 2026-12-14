import type { Metadata } from "next";
import ScholarshipView from "@/components/pages/ScholarshipView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { SITE_URL, buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "T-MAT Scholarship Test 2026 | Win up to 100% Scholarship - Team Excellent Patna",
  description: "Apply for T-MAT (Team Excellent Mentorship & Admission Test) 2026 to win up to 100% scholarship on IIT-JEE, NEET, and Class 6-10 foundation courses in Patna. Check exam dates, syllabus, and results.",
  keywords: "t-mat scholarship test 2026, coaching scholarship in patna, 100 percent scholarship iit jee neet, team excellent scholarship exam, admission test bihar",
  path: "/scholarship",
});

export default function Page() {
  const tmatNode = {
    "@type": "Thing",
    "@id": `${SITE_URL}/scholarship#tmat`,
    name: "Team Excellent Mentorship & Admission Test",
    alternateName: "T-MAT",
    url: `${SITE_URL}/scholarship`,
  };

  const nodes = buildPageGraph({
    path: "/scholarship",
    title: "T-MAT Scholarship Test",
    description:
      "Information and registration for the Team Excellent Mentorship & Admission Test and its tuition scholarships.",
    mainEntity: { "@id": `${SITE_URL}/scholarship#tmat` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "T-MAT Scholarship Test", path: "/scholarship" },
    ],
    extraNodes: [tmatNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <ScholarshipView />
    </>
  );
}

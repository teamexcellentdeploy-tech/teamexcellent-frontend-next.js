import type { Metadata } from "next";
import ScholarshipView from "@/components/pages/ScholarshipView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { SITE_URL, buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TE-MAT Scholarship Test 2026 | Win up to 100% Scholarship - Team Excellent Patna",
  description: "Apply for TE-MAT (Team Excellent Mentorship & Admission Test) 2026 to win up to 100% scholarship on IIT-JEE, NEET, and Class 6-10 foundation courses in Patna. Check exam dates, syllabus, and results.",
  keywords: "TE-MAT scholarship test 2026, coaching scholarship in patna, 100 percent scholarship iit jee neet, team excellent scholarship exam, admission test bihar",
  path: "/scholarship",
});

export default function Page() {
  const tematNode = {
    "@type": "Thing",
    "@id": `${SITE_URL}/scholarship#te-mat`,
    name: "Team Excellent Mentorship & Admission Test",
    alternateName: "TE-MAT",
    url: `${SITE_URL}/scholarship`,
  };

  const nodes = buildPageGraph({
    path: "/scholarship",
    title: "TE-MAT Scholarship Test",
    description:
      "Information and registration for the Team Excellent Mentorship & Admission Test and its tuition scholarships.",
    mainEntity: { "@id": `${SITE_URL}/scholarship#te-mat` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "TE-MAT Scholarship Test", path: "/scholarship" },
    ],
    extraNodes: [tematNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <ScholarshipView />
    </>
  );
}

import type { Metadata } from "next";
import ScholarshipView from "@/components/pages/ScholarshipView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "T-MAT Scholarship Test 2026 | Win up to 100% Scholarship - Team Excellent Patna",
  description: "Apply for T-MAT (Team Excellent Mentorship & Admission Test) 2026 to win up to 100% scholarship on IIT-JEE, NEET, and Class 6-10 foundation courses in Patna. Check exam dates, syllabus, and results.",
  keywords: "t-mat scholarship test 2026, coaching scholarship in patna, 100 percent scholarship iit jee neet, team excellent scholarship exam, admission test bihar",
  path: "/scholarship",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/scholarship",
    title: "T-MAT Scholarship Test 2026 | Win up to 100% Scholarship - Team Excellent Patna",
    description:
      "Apply for T-MAT (Team Excellent Mentorship & Admission Test) 2026 to win up to 100% scholarship on IIT-JEE, NEET, and Class 6-10 foundation courses in Patna. Check exam dates, syllabus, and results.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "T-MAT Scholarship Test", path: "/scholarship" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <ScholarshipView />
    </>
  );
}

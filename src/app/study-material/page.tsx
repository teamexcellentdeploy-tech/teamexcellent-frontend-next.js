import type { Metadata } from "next";
import StudyMaterialView from "@/components/pages/StudyMaterialView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { STUDY_MATERIAL_FAQS } from "@/lib/extraFaqs";
import {
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Comprehensive Study Material | Team Excellent Career Institute Patna",
  description: "Get high-quality IIT JEE & NEET study materials, Daily Practice Problems (DPPs), question banks, and revision notes from Team Excellent Career Institute Patna.",
  keywords: "jee study material patna, neet study material, dpp iit jee, chemistry notes, physics worksheets patna, biology coaching material",
  path: "/study-material",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/study-material",
    title: "Comprehensive Study Material | Team Excellent Career Institute Patna",
    description:
      "Get high-quality IIT JEE & NEET study materials, Daily Practice Problems (DPPs), question banks, and revision notes from Team Excellent Career Institute Patna.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Study Material", path: "/study-material" },
    ],
    extraNodes: [buildFaqSchema(STUDY_MATERIAL_FAQS)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <StudyMaterialView />
    </>
  );
}

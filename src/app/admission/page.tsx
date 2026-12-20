import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AdmissionProcess from "@/components/AdmissionProcess";
import ExploreLinks from "@/components/ExploreLinks";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { admissionFaqs } from "@/lib/faqs";
import {
  ACADEMIC_COUNSELLING_SERVICE_NODE,
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Admission Process & TE-MAT Scholarship | Team Excellent Career Institute Patna",
  description:
    "Apply for admission to Team Excellent Career Institute in Patna for IIT-JEE, NEET UG, and Class 6-10 Foundation courses. Learn about our 5-step admission process, required documents, and up to 100% TE-MAT scholarship.",
  keywords:
    "Team Excellent admission, TE-MAT scholarship test Patna, JEE admission Patna, NEET admission Patna, coaching fees scholarship Bihar",
  path: "/admission",
});

export default function AdmissionPage() {
  const nodes = buildPageGraph({
    path: "/admission",
    title: "Admission Procedure & Guidelines",
    description:
      "Steps to enrol in IIT-JEE, NEET UG, and Class 6–10 Foundation batches at the Patna campus.",
    about: { "@id": `${SITE_URL}/#organization` },
    mentions: { "@id": `${SITE_URL}/contact#academic-counselling` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admission Procedure & Guidelines", path: "/admission" },
    ],
    extraNodes: [ACADEMIC_COUNSELLING_SERVICE_NODE],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Navbar />
      <main id="main-content">
        <AdmissionProcess />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  );
}

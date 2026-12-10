import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AdmissionProcess from "@/components/AdmissionProcess";
import { admissionFaqs } from "@/lib/faqs";
import ExploreLinks from "@/components/ExploreLinks";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Admission Process & T-MAT Scholarship | Team Excellent Career Institute Patna",
  description:
    "Apply for admission to Team Excellent Career Institute in Patna for IIT-JEE, NEET UG, and Class 6-10 Foundation courses. Learn about our 5-step admission process, required documents, and up to 100% T-MAT scholarship.",
  keywords:
    "Team Excellent admission, T-MAT scholarship test Patna, JEE admission Patna, NEET admission Patna, coaching fees scholarship Bihar",
  path: "/admission",
});

export default function AdmissionPage() {
  const nodes = buildPageGraph({
    path: "/admission",
    title:
      "Admission Process & T-MAT Scholarship | Team Excellent Career Institute Patna",
    description:
      "Apply for admission to Team Excellent Career Institute in Patna for IIT-JEE, NEET UG, and Class 6-10 Foundation courses. Learn about our 5-step admission process, required documents, and up to 100% T-MAT scholarship.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admission", path: "/admission" },
    ],
    extraNodes: [buildFaqSchema(admissionFaqs)],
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

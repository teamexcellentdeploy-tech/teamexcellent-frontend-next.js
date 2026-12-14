import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactUs from "@/components/ContactUs";
import ExploreLinks from "@/components/ExploreLinks";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { CAMPUS_FAQS } from "@/lib/extraFaqs";
import {
  ACADEMIC_COUNSELLING_SERVICE_NODE,
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Contact Team Excellent Career Institute Patna | Address, Phone & Counseling",
  description:
    "Contact Team Excellent Career Institute near NMCH College, Bajar Samiti, Saketpuri, Patna. Call +91 9942000371 / +91 9942000372 or book a 1-on-1 counseling session for JEE, NEET & Foundation batches.",
  keywords:
    "Team Excellent Patna contact, Team Excellent address Bajar Samiti Saketpuri, JEE coaching Patna phone number, NEET coaching Patna contact",
  path: "/contact",
});

export default function ContactPage() {
  const nodes = buildPageGraph({
    path: "/contact",
    title: "Contact Team Excellent Career Institute",
    description:
      "Campus address, phone numbers, and academic counselling hours in Saketpuri, Patna.",
    webPageType: "ContactPage",
    mainEntity: { "@id": `${SITE_URL}/#localbusiness` },
    mentions: { "@id": `${SITE_URL}/contact#academic-counselling` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Team Excellent Career Institute", path: "/contact" },
    ],
    extraNodes: [ACADEMIC_COUNSELLING_SERVICE_NODE],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Navbar />
      <main id="main-content">
        <ContactUs />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  );
}

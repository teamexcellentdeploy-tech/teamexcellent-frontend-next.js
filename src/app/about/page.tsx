import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AboutContent, { ABOUT_FAQS } from "@/components/AboutContent";
import ExploreLinks from "@/components/ExploreLinks";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  SITE_URL,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "About Team Excellent Career Institute | Best JEE & NEET Coaching in Patna",
  description:
    "Learn about Team Excellent Career Institute in Patna, led by IITian & medical faculty. Discover our mission, vision, 4 academic pillars, and 12+ years of JEE, NEET & Foundation results.",
  keywords:
    "About Team Excellent, Team Excellent Career Institute Patna, Albert Newwel IIT-BHU, best coaching institute in Patna, JEE NEET faculty Patna",
  path: "/about",
});

export default function AboutPage() {
  const directorSchema = {
    "@type": "Person",
    "@id": `${SITE_URL}/#albert-newwel`,
    name: "Albert Newwel",
    jobTitle: "Director & Senior Physics Mentor",
    knowsAbout: [
      "IIT-JEE Physics",
      "JEE Main & Advanced",
      "NEET-UG Physics",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "IIT (BHU) Varanasi",
    },
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const faqNode = buildFaqSchema(
    ABOUT_FAQS.map((item) => ({ question: item.q, answer: item.a }))
  );

  const nodes = buildPageGraph({
    path: "/about",
    title:
      "About Team Excellent Career Institute | Best JEE & NEET Coaching in Patna",
    description:
      "Learn about Team Excellent Career Institute in Patna, led by IITian & medical faculty. Discover our mission, vision, 4 academic pillars, and 12+ years of JEE, NEET & Foundation results.",
    webPageType: "AboutPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ],
    extraNodes: [directorSchema, faqNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Navbar />
      <main id="main-content">
        <AboutContent />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  );
}

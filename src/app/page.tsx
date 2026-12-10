import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Strip from "@/components/Strip";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import TrustedSection from "@/components/TrustedSection";
import Programs from "@/components/Programs";
import WhyChooseSection from "@/components/WhyChooseSection";
import AdmissionRoadmap from "@/components/AdmissionRoadmap";
import Features from "@/components/Features";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";
import { fetchApprovedReviews, type ReviewItem } from "@/lib/reviewApi";

const ResultsSection = dynamic(() => import("@/components/ResultsSection"));
const TMatSection = dynamic(() => import("@/components/TMatSection"));
const CbtSection = dynamic(() => import("@/components/CbtSection"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const InlineEnquirySection = dynamic(() => import("@/components/InlineEnquirySection"));
const FAQSection = dynamic(() => import("@/components/FAQSection"));
const ExploreLinks = dynamic(() => import("@/components/ExploreLinks"));
const Footer = dynamic(() => import("@/components/Footer"));

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title:
    "IIT-JEE & NEET Coaching in Patna | Team Excellent Career Institute",
  description:
    "Looking for the best IIT-JEE & NEET coaching in Patna? Team Excellent Career Institute turns Bihar's talent into doctors and engineers with expert mentoring and smart classes. Enroll for Class 6-10 foundations, JEE, and NEET success.",
  keywords:
    "IIT-JEE coaching in Patna, NEET coaching in Patna, best coaching for JEE in Bihar, medical entrance preparation, Team Excellent Career Institute, Patna coaching center, Class 6 to 10 foundation",
  path: "/",
  ogTitle:
    "IIT-JEE & NEET Coaching in Patna | Team Excellent Career Institute",
  ogDescription:
    "Turning Bihar's Talent into IITians & Doctors. Join Team Excellent for the best JEE & NEET preparation in Patna.",
});

const homepageFaqs = [
  {
    question: "What is Team Excellent Career Institute?",
    answer:
      "Team Excellent Career Institute is a premier coaching center in Patna specializing in IIT-JEE (Main & Advanced), NEET preparation, and Class 6-10 foundations. We focus on building deep conceptual clarity and problem-solving skills.",
  },
  {
    question: "Where is Team Excellent located in Patna?",
    answer:
      "We are located near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar, 800016. Our location is easily accessible for students in Patna.",
  },
  {
    question: "Which courses does Team Excellent offer?",
    answer:
      "We offer comprehensive 1-year and 2-year classroom courses for IIT-JEE and NEET (Class 11, Class 12, Repeater/Dropper batches), along with Pre-Foundation courses for Class 6 to 10 students.",
  },
  {
    question: "Does Team Excellent provide JEE coaching in Patna?",
    answer:
      "Yes, Team Excellent is highly rated for JEE Main and Advanced coaching in Patna, offering mentorship from experienced educators and IITian faculty.",
  },
  {
    question: "Does Team Excellent provide NEET coaching in Patna?",
    answer:
      "Yes, we offer specialized NEET coaching in Patna with focused curriculum design in Physics, Chemistry, and Biology to boost scores in competitive medical entrances.",
  },
  {
    question: "Does Team Excellent offer coaching for JEE droppers?",
    answer:
      "Yes, we offer dedicated JEE repeater/dropper batches. These programs emphasize rapid concept revision, continuous mock tests, and rigorous numerical practice.",
  },
  {
    question: "Does Team Excellent offer NEET dropper batches?",
    answer:
      "Yes, our NEET repeater batch is customized for medical aspirants aiming to boost their ranks with specialized study materials and diagnostic tests.",
  },
  {
    question: "How can I take admission to Team Excellent?",
    answer:
      "You can apply online, take our T-MAT scholarship exam, or visit our Patna admission desk near NMCH College. Admissions are open for both foundation and entrance batches.",
  },
  {
    question: "How can I contact Team Excellent?",
    answer:
      "You can call us at +91 9942000371 or +91 9942000372, email us at teamexcellentpatna@gmail.com, or visit our Saketpuri center in Patna.",
  },
  {
    question: "Why should students choose Team Excellent?",
    answer:
      "Students choose us for our qualified faculty, interactive smart classrooms, custom study packages, dedicated doubt desks, and computer-based test portal.",
  },
];

export default async function HomePage() {
  let approvedReviews: ReviewItem[] = [];

  try {
    const data = await fetchApprovedReviews();
    if (data?.success && Array.isArray(data.reviews) && data.reviews.length > 0) {
      approvedReviews = data.reviews;
    }
  } catch {
    // Fallback gracefully when backend is unreachable
  }

  const nodes = buildPageGraph({
    path: "/",
    title: "IIT-JEE & NEET Coaching in Patna | Team Excellent Career Institute",
    description:
      "Looking for the best IIT-JEE & NEET coaching in Patna? Team Excellent Career Institute turns Bihar's talent into doctors and engineers with expert mentoring and smart classes. Enroll for Class 6-10 foundations, JEE, and NEET success.",
    breadcrumbs: [{ name: "Home", path: "/" }],
    extraNodes: [buildFaqSchema(homepageFaqs)],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />

      <Navbar />
      <main id="main-content">
        <Hero />
        <Strip />
        <InPageJumpLinks
          items={[
            { label: "JEE & NEET Programs", href: "#programs" },
            { label: "Verified Results", href: "#results" },
            { label: "T-MAT Scholarship", href: "#tmat-scholarship" },
            { label: "NTA CBT & OMR", href: "#cbt-portal" },
            { label: "Student Reviews", href: "#reviews" },
            { label: "Enquiry Form", href: "#enquiry-form" },
            { label: "FAQs", href: "#faqs" },
          ]}
        />
        <TrustedSection />
        <div id="programs" className="scroll-mt-24">
          <Programs />
        </div>
        <div id="results" className="cv-auto scroll-mt-24">
          <ResultsSection />
        </div>
        <div id="tmat-scholarship" className="cv-auto scroll-mt-24">
          <TMatSection />
        </div>
        <div className="cv-auto">
          <WhyChooseSection />
        </div>
        <div className="cv-auto">
          <AdmissionRoadmap />
        </div>
        <div id="cbt-portal" className="cv-auto scroll-mt-24">
          <CbtSection />
        </div>
        <div className="cv-auto">
          <Features />
        </div>
        <div id="reviews" className="cv-auto scroll-mt-24">
          <Testimonials initialReviews={approvedReviews} />
        </div>
        <div className="cv-auto">
          <InlineEnquirySection />
        </div>
        <div className="cv-auto">
          <FAQSection faqs={homepageFaqs} />
        </div>
        <div className="cv-auto">
          <ExploreLinks />
        </div>
      </main>
      <div className="cv-auto">
        <Footer />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import MedicalCoachingView from "@/components/pages/MedicalCoachingView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { MEDICAL_COACHING_FAQS } from "@/lib/medicalCoachingFaqs";
import {
  NEET_COURSES,
  SITE_URL,
  buildCourseListNode,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Medical Coaching in Patna (NEET-UG) | Team Excellent",
  description:
    "Offline medical entrance coaching in Patna near NMCH for NEET-UG. Small 35–45 batches, NCERT Biology, Physics doubt desk, OMR mocks & scholarships.",
  keywords:
    "medical coaching in Patna, MBBS coaching in Patna, NEET medical coaching Saketpuri, medical entrance coaching Bihar, Team Excellent Patna medical",
  path: "/medical-coaching-in-patna",
});

export default function MedicalCoachingPage() {
  const title = "Medical Coaching in Patna (NEET-UG & MBBS)";
  const description =
    "Offline medical entrance coaching in Patna for Class 11, Class 12, and dropper students preparing for NEET UG.";

  const nodes = buildPageGraph({
    path: "/medical-coaching-in-patna",
    title,
    description,
    webPageType: "CollectionPage",
    mainEntity: { "@id": `${SITE_URL}/medical-coaching-in-patna#list` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "NEET Coaching in Patna", path: "/best-neet-coaching-in-patna" },
      { name: title, path: "/medical-coaching-in-patna" },
    ],
    extraNodes: [
      buildCourseListNode({
        path: "/medical-coaching-in-patna",
        name: title,
        courses: NEET_COURSES,
      }),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <MedicalCoachingView />
    </>
  );
}

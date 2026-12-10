import type { Metadata } from "next";
import MedicalCoachingView from "@/components/pages/MedicalCoachingView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { MEDICAL_COACHING_FAQS } from "@/lib/medicalCoachingFaqs";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Medical Coaching in Patna (NEET-UG & MBBS 2027) | Team Excellent",
  description:
    "Medical coaching in Patna for NEET-UG and MBBS entrance at Saketpuri near NMCH. Small 35–45 batches, NCERT Biology, Physics doubt desk, OMR mocks & T-MAT scholarship.",
  keywords:
    "medical coaching in Patna, MBBS coaching in Patna, NEET medical coaching Saketpuri, medical entrance coaching Bihar, Team Excellent Patna medical",
  path: "/medical-coaching-in-patna",
});

export default function MedicalCoachingPage() {
  const nodes = buildPageGraph({
    path: "/medical-coaching-in-patna",
    title: "Medical Coaching in Patna (NEET-UG & MBBS 2027) | Team Excellent",
    description:
      "Medical coaching in Patna for NEET-UG and MBBS entrance at Saketpuri near NMCH. Small 35–45 batches, NCERT Biology, Physics doubt desk, OMR mocks & T-MAT scholarship.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Best NEET Coaching in Patna",
        path: "/best-neet-coaching-in-patna",
      },
      {
        name: "Medical Coaching in Patna",
        path: "/medical-coaching-in-patna",
      },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "Medical Coaching in Patna (NEET-UG & MBBS)",
        description:
          "Offline medical entrance coaching in Patna for Class 11, Class 12, and dropper students preparing for NTA NEET-UG, AIIMS, PMCH, IGIMS, and Bihar government medical colleges.",
        path: "/medical-coaching-in-patna",
        educationalLevel: "Class 11, Class 12 & NEET Dropper",
      }),
      buildFaqSchema(MEDICAL_COACHING_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <MedicalCoachingView />
    </>
  );
}

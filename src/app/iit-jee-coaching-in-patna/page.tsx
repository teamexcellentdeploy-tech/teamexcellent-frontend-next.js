import type { Metadata } from "next";
import JeeClass11View from "@/components/pages/JeeClass11View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

const IIT_JEE_FAQS = [
  {
    question: "Which is the best IIT JEE coaching in Patna?",
    answer:
      "It depends on your target, budget and learning style. Compare faculty, batch size, test series and verified results at two or three institutes. Team Excellent offers IITian-led Main and Advanced coaching with focused batches and a free demo class, so you can judge before enrolling.",
  },
  {
    question: "How do I get admission into an IIT?",
    answer:
      "You must qualify through JEE Main, appear in JEE Advanced, and then take part in JoSAA counselling, where seats are allotted by rank, category and choice. Preparation should cover both exams together.",
  },
  {
    question: "Is JEE Main enough to get into an IIT?",
    answer:
      "No. JEE Main is the qualifying exam, and IIT admission is based on JEE Advanced. JEE Main alone can lead to NITs, IIITs and other institutes.",
  },
  {
    question: "When should I start IIT JEE preparation?",
    answer:
      "Ideally in Class 9–10 with a foundation course, or at the start of Class 11 at the latest. A 2-year program leaves time for two revisions and enough mock tests.",
  },
  {
    question: "What is the fee for IIT JEE coaching in Patna?",
    answer:
      "Classroom fees depend on the program duration and scholarship eligibility. Request a written fee breakdown from our Patna admissions desk at +91 9942000371, with merit-based scholarships of up to 100% of tuition available through T-MAT.",
  },
  {
    question: "Does Team Excellent have a dropper batch for IIT JEE?",
    answer:
      "Yes. Our 1-year dropper batch begins with diagnostic review, then follows a plan of concept repair, daily practice and mock tests, with individual mentoring.",
  },
  {
    question: "Can I crack IIT JEE from Patna without going to Kota?",
    answer:
      "Yes. Results depend mainly on teaching quality, consistent study and regular test practice. Many students prepare successfully from their home city, with lower living costs and family support.",
  },
  {
    question: "Can I prepare for IIT JEE and my board exams together?",
    answer:
      "Yes. Much of the JEE syllabus overlaps with Class 11–12 board topics. Our Class 12 program is planned around board dates.",
  },
  {
    question: "Do you offer a scholarship test?",
    answer:
      "Yes. T-MAT (Team Excellent Mentorship & Admission Test) offers fee waivers of up to 100% on tuition based on merit. Contact us on +91 9942000371 for upcoming test dates.",
  },
  {
    question: "Can I attend a demo class before joining?",
    answer:
      "Yes. You can attend a free demo class, meet the mentors and ask about fees and batches before you decide.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "IIT JEE Coaching in Patna 2027 | Main + Advanced | Team Excellent",
  description:
    "IIT JEE coaching in Patna with IITian mentors. Complete Main + Advanced roadmap for Class 11, 12 & droppers, weekly tests, fees & a free demo class.",
  keywords:
    "IIT JEE coaching in Patna, IIT coaching in Patna, Main and Advanced coaching Patna, Class 11 IIT JEE Patna, JoSAA IIT preparation Patna, Team Excellent Patna",
  path: "/iit-jee-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/iit-jee-coaching-in-patna",
    title: "IIT JEE Coaching in Patna 2027 | Main + Advanced | Team Excellent",
    description:
      "IIT JEE coaching in Patna with IITian mentors. Complete Main + Advanced roadmap for Class 11, 12 & droppers, weekly tests, fees & a free demo class.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Best JEE Coaching in Patna",
        path: "/best-jee-coaching-in-patna",
      },
      {
        name: "IIT JEE Coaching in Patna",
        path: "/iit-jee-coaching-in-patna",
      },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "IIT JEE Coaching in Patna: Main + Advanced Roadmap",
        description:
          "IIT JEE coaching in Patna with IITian mentors. Complete Main + Advanced roadmap for Class 11, 12 & droppers, weekly tests, fees & a free demo class.",
        path: "/iit-jee-coaching-in-patna",
        educationalLevel: "Class 11 & Class 12 (2-Year Classroom)",
      }),
      buildFaqSchema(IIT_JEE_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeClass11View />
    </>
  );
}

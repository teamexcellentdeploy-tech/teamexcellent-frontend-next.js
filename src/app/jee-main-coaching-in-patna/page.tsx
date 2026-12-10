import type { Metadata } from "next";
import JeeMainCoachingView from "@/components/pages/JeeMainCoachingView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

const JEE_MAIN_FAQS = [
  {
    question: "Which is the best JEE Main coaching in Patna?",
    answer:
      "It depends on your target, budget and learning style. Compare faculty, batch size, test series and verified results at two or three institutes. Team Excellent offers IITian-led JEE Main coaching with CBT-pattern mock tests and a free demo class, so you can judge before enrolling.",
  },
  {
    question: "What is the JEE Main exam pattern?",
    answer:
      "JEE Main is a computer-based test conducted by NTA, covering Physics, Chemistry and Mathematics for B.E./B.Tech admission. Because question counts, marking rules and session dates can update each cycle, students should verify the latest details in the official NTA information bulletin.",
  },
  {
    question: "Is JEE Main coaching in Patna enough to crack the exam?",
    answer:
      "Coaching gives structure, guidance and test practice, but results also depend on your own consistent study and revision. Students who solve PYQs, take regular mocks and analyse mistakes tend to improve fastest.",
  },
  {
    question: "What is the fee for JEE Main coaching in Patna?",
    answer:
      "Classroom fees depend on the programme duration and scholarship eligibility. At Team Excellent, request a written fee breakdown from our Patna admissions desk at +91 9942000371, with merit-based scholarships of up to 100% of tuition available through T-MAT.",
  },
  {
    question: "Can I get into an NIT through JEE Main?",
    answer:
      "Yes. NIT admission is through JoSAA counselling based on your JEE Main rank, category, home-state quota and choice order. Check the previous year's cutoffs on the official JoSAA site.",
  },
  {
    question: "Is JEE Main enough to get into an IIT?",
    answer:
      "No. JEE Main is the qualifying exam. IIT admission is based on JEE Advanced, for which only a limited number of top JEE Main qualifiers are eligible.",
  },
  {
    question: "When should I start JEE Main preparation?",
    answer:
      "Ideally at the start of Class 11, or earlier with a foundation course. Starting in Class 12 or as a dropper is still possible with a tight, well-planned schedule.",
  },
  {
    question: "Do you offer CBT-pattern mock tests?",
    answer:
      "Yes. Students take weekly CBT-pattern tests and full-length mocks in the same format and timing as the real NTA exam, followed by mistake analysis.",
  },
  {
    question: "Does Team Excellent have a JEE Main dropper batch?",
    answer:
      "Yes. Our 1-year dropper batch begins with diagnostic review, then follows concept repair, daily practice and mock tests, with individual mentoring.",
  },
  {
    question: "Can I attend a demo class before joining?",
    answer:
      "Yes. You can attend a free demo class, meet the mentors and ask about fees and batches before you decide.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title:
    "JEE Main Coaching in Patna 2027 | CBT Mock Tests & PYQs | Team Excellent",
  description:
    "JEE Main coaching in Patna with NTA CBT-pattern mock tests, PYQ practice and speed-accuracy training by IITian mentors. NIT/IIIT goal? Book a free demo.",
  keywords:
    "JEE Main coaching in Patna, NTA CBT mock tests Patna, JEE Main PYQ coaching Patna, NIT IIIT coaching Patna, JEE Main dropper batch Patna, Team Excellent Patna",
  path: "/jee-main-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/jee-main-coaching-in-patna",
    title:
      "JEE Main Coaching in Patna 2027 | CBT Mock Tests & PYQs | Team Excellent",
    description:
      "JEE Main coaching in Patna with NTA CBT-pattern mock tests, PYQ practice and speed-accuracy training by IITian mentors. NIT/IIIT goal? Book a free demo.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Best JEE Coaching in Patna",
        path: "/best-jee-coaching-in-patna",
      },
      {
        name: "JEE Main Coaching in Patna",
        path: "/jee-main-coaching-in-patna",
      },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "JEE Main Coaching in Patna: NTA CBT Pattern & PYQ Training",
        description:
          "JEE Main coaching in Patna with NTA CBT-pattern mock tests, PYQ practice and speed-accuracy training by IITian mentors. NIT/IIIT goal? Book a free demo.",
        path: "/jee-main-coaching-in-patna",
        educationalLevel: "Class 11, Class 12 & JEE Main Dropper",
      }),
      buildFaqSchema(JEE_MAIN_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeMainCoachingView />
    </>
  );
}

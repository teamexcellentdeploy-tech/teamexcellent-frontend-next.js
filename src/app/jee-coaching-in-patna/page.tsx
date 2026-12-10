import type { Metadata } from "next";
import JeeClass12View from "@/components/pages/JeeClass12View";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

const JEE_COACHING_FAQS = [
  {
    question: "What is the best JEE coaching in Patna?",
    answer:
      "The best choice depends on your target, budget and learning style. Compare faculty, batch size, test series, doubt support and verified results at two or three institutes. Team Excellent offers focused batches, weekly tests, a daily doubt desk and a free demo class so you can judge before you enroll.",
  },
  {
    question:
      "Does Team Excellent offer coaching for both JEE Main and JEE Advanced?",
    answer:
      "Yes. Our programs prepare students for both exams together. JEE Main preparation focuses on speed and accuracy, while JEE Advanced preparation adds deeper multi-concept problem solving and full-length mock simulations.",
  },
  {
    question: "Which class should I join JEE coaching?",
    answer:
      "Ideally Class 11, or earlier through a foundation course. Class 12 students and droppers can still join, with a tighter, well-planned schedule.",
  },
  {
    question: "Does Team Excellent provide JEE coaching for Class 11?",
    answer:
      "Yes. The Class 11 program is a 2-year course that builds core concepts, uses structured practice sheets and balances school board exams.",
  },
  {
    question: "Does Team Excellent provide JEE coaching for Class 12?",
    answer:
      "Yes. The 1-year Class 12 program combines board preparation with the complete JEE Main and Advanced syllabus, PYQ practice, Class 11 revision capsules and full-revision mocks.",
  },
  {
    question: "Does Team Excellent have a JEE dropper batch?",
    answer:
      "Yes. The dropper program focuses on full syllabus revision, weak-topic diagnostics and test strategy for students repeating the exam.",
  },
  {
    question: "Does Team Excellent provide a JEE test series?",
    answer:
      "Yes. Tests include chapter tests, part tests, full-syllabus tests and JEE Main and Advanced mocks, with performance analysis after each test.",
  },
  {
    question: "What is the batch size for JEE coaching at Team Excellent?",
    answer:
      "Our average batch size is about 40 students, which allows classroom interaction and direct access to faculty.",
  },
  {
    question: "Are scholarships available for JEE courses?",
    answer:
      "Yes. The T-MAT scholarship test offers scholarships of up to 100% based on performance. Call +91 9942000371 for the next date.",
  },
  {
    question: "What is the fee for JEE coaching in Patna?",
    answer:
      "Fees vary by program duration and T-MAT scholarship eligibility. Module books and CBT mocks are included; contact our Patna admission desk on +91 9942000371 for the current written fee breakdown and instalment options.",
  },
  {
    question: "How can I take admission to Team Excellent?",
    answer:
      "Submit an enquiry, attend counselling, choose your course, complete registration and receive your batch allocation. You can also visit us at Saketpuri or call +91 9942000371.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "JEE Coaching in Patna 2027 | Class 11, 12 & Dropper | Team Excellent",
  description:
    "JEE coaching in Patna for Class 11, 12 & droppers. IITian mentors, batches of about 40, weekly CBT tests, daily doubt desk, T-MAT scholarship up to 100%.",
  keywords:
    "JEE coaching in Patna, JEE coaching for Class 11 12 and dropper Patna, IIT JEE Main and Advanced classes Patna, Team Excellent Career Institute",
  path: "/jee-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/jee-coaching-in-patna",
    title: "JEE Coaching in Patna 2027 | Class 11, 12 & Dropper | Team Excellent",
    description:
      "JEE coaching in Patna for Class 11, 12 & droppers. IITian mentors, batches of about 40, weekly CBT tests, daily doubt desk, T-MAT scholarship up to 100%.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "JEE Coaching in Patna", path: "/jee-coaching-in-patna" },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "JEE Coaching in Patna: Class 11, Class 12 & Dropper Programs",
        description:
          "JEE coaching in Patna for Class 11, 12 & droppers. IITian mentors, batches of about 40, weekly CBT tests, daily doubt desk, T-MAT scholarship up to 100%.",
        path: "/jee-coaching-in-patna",
        educationalLevel: "Class 11, Class 12 & Dropper",
      }),
      buildFaqSchema(JEE_COACHING_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeClass12View />
    </>
  );
}

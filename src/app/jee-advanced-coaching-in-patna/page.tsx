import type { Metadata } from "next";
import JeeAdvancedCoachingView from "@/components/pages/JeeAdvancedCoachingView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

const JEE_ADV_FAQS = [
  {
    question: "Does Team Excellent provide JEE Advanced coaching in Patna?",
    answer:
      "Yes. Team Excellent offers JEE Advanced coaching in Patna with senior IITian mentors, advanced-level study material, Advanced-pattern mock tests and a daily 1-on-1 doubt desk. Programs are available for Class 11, Class 12 and dropper students, and a free demo class is available.",
  },
  {
    question: "Who is eligible for JEE Advanced?",
    answer:
      "Candidates must qualify in JEE Main and rank within the prescribed top group, which is the top 2,50,000 qualifiers. They are also allowed a maximum of two attempts in two consecutive years. Check the official brochure at jeeadv.ac.in for the full criteria.",
  },
  {
    question: "How is JEE Advanced different from JEE Main?",
    answer:
      "JEE Main tests speed and accuracy on mostly direct application questions and leads to NITs and IIITs. JEE Advanced tests conceptual depth through multi-concept problems and is the entrance exam for the IITs. Preparation for the two needs different practice.",
  },
  {
    question: "What subjects are covered in JEE Advanced preparation?",
    answer:
      "Physics, Chemistry and Mathematics, covering the Class 11 and 12 syllabus. At Team Excellent this includes derivations, organic reaction mechanisms and calculus, practised at three difficulty levels.",
  },
  {
    question: "Does Team Excellent provide advanced-level study material?",
    answer:
      "Yes. Students receive in-house classroom notes, graded practice sheets from Level 1 to Level 3, daily practice problems, PYQ workbooks and a formula and revision kit, all included in the classroom package.",
  },
  {
    question: "Does Team Excellent conduct JEE Advanced mock tests?",
    answer:
      "Yes. We conduct weekly chapter tests, cumulative part tests, full-syllabus mocks and simulated double-paper Advanced tests, each followed by a diagnostic report on speed, accuracy and weak areas.",
  },
  {
    question: "Are doubt-solving sessions available?",
    answer:
      "Yes. A daily doubt desk lets students sit one-on-one with teachers to resolve specific problems. Doubts from daily practice sheets are cleared by the next day.",
  },
  {
    question: "Does Team Excellent provide personalized academic guidance?",
    answer:
      "Yes. Each student receives individual mentoring, performance tracking and customized improvement plans, alongside regular review sessions on exam-attempt strategy and confidence.",
  },
  {
    question: "What is the JEE Advanced coaching fee at Team Excellent?",
    answer:
      "Fees depend on the program (Class 11, Class 12 or dropper) and any scholarship. Module books and CBT mock tests are included, and scholarships of up to 100% are available through the T-MAT exam. Call +91 9942000371 for the current written fee structure.",
  },
  {
    question: "How can I join JEE Advanced coaching at Team Excellent?",
    answer:
      "Submit an online enquiry, take academic counselling, appear for the T-MAT scholarship test, choose your batch and begin. You can also visit the Saketpuri campus or call +91 9942000371.",
  },
  {
    question: "When is JEE Advanced 2027?",
    answer:
      "According to IIT Delhi's official press release, JEE (Advanced) 2027 is scheduled for Sunday, May 23, 2027, with IIT Delhi as the organising institute. Registration dates are announced on jeeadv.ac.in.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title:
    "JEE Advanced Coaching in Patna 2027 | IITian Mentors | Team Excellent",
  description:
    "JEE Advanced coaching in Patna: multi-concept problem solving, Advanced-pattern mocks and 1-on-1 doubt desk with IITian mentors. 12+ years. Book a free demo.",
  keywords:
    "JEE Advanced coaching in Patna, IIT JEE Advanced preparation Patna, double paper mock tests Patna, IITian mentors Patna, Team Excellent Patna",
  path: "/jee-advanced-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/jee-advanced-coaching-in-patna",
    title:
      "JEE Advanced Coaching in Patna 2027 | IITian Mentors | Team Excellent",
    description:
      "JEE Advanced coaching in Patna: multi-concept problem solving, Advanced-pattern mocks and 1-on-1 doubt desk with IITian mentors. 12+ years. Book a free demo.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Best JEE Coaching in Patna",
        path: "/best-jee-coaching-in-patna",
      },
      {
        name: "JEE Advanced Coaching in Patna",
        path: "/jee-advanced-coaching-in-patna",
      },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "JEE Advanced Coaching in Patna: Multi-Concept Mastery",
        description:
          "JEE Advanced coaching in Patna: multi-concept problem solving, Advanced-pattern mocks and 1-on-1 doubt desk with IITian mentors. 12+ years. Book a free demo.",
        path: "/jee-advanced-coaching-in-patna",
        educationalLevel: "JEE Advanced / IIT Aspirants",
      }),
      buildFaqSchema(JEE_ADV_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeAdvancedCoachingView />
    </>
  );
}

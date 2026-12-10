import type { Metadata } from "next";
import JeeView from "@/components/pages/JeeView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

const JEE_PAGE_FAQS = [
  {
    question: "Which is the best coaching for JEE in Patna?",
    answer:
      "It depends on your target, budget and learning style. Compare batch size, faculty, test series and verified results at two or three institutes. Team Excellent offers IITian-led JEE Main and Advanced coaching with focused batches and a free demo class, so you can judge for yourself before enrolling.",
  },
  {
    question:
      "Why should I choose Team Excellent for JEE coaching in Patna?",
    answer:
      "Team Excellent offers IITian mentors, focused batches, weekly tests with mistake analysis, daily doubt support and personal mentoring across Class 11, Class 12 and dropper programs. A free demo class and written fee terms let you compare us with other Patna institutes before deciding.",
  },
  {
    question: "What is the fee for JEE coaching in Patna?",
    answer:
      "Fees vary by institute, programme duration and scholarship eligibility. At Team Excellent, request a written fee breakdown from our Patna admissions desk for your chosen batch, with merit-based scholarships of up to 100% of tuition available through T-MAT.",
  },
  {
    question: "Does Team Excellent have a JEE dropper batch?",
    answer:
      "Yes. Our 1-year dropper batch starts with a diagnostic review, then follows a plan of concept repair, daily practice and mock tests, with individual mentoring.",
  },
  {
    question:
      "Which coaching is best for Class 11 students who want to crack IIT?",
    answer:
      "Look for a 2-year program that covers Class 11 and 12 together, with Advanced-level practice and regular tests. Team Excellent's IIT-JEE Complete Program is built for this, with IITian mentors and weekly test analysis.",
  },
  {
    question: "Is JEE coaching in Patna as good as Kota?",
    answer:
      "Kota offers a larger and more competitive peer group. Patna offers lower living costs and the support of home. Results depend mostly on teaching quality, a student's consistency and the test practice they get, not only the city.",
  },
  {
    question: "When should I join JEE coaching?",
    answer:
      "Ideally in Class 9–10 with a foundation course, or at the start of Class 11. Joining in Class 12 or as a dropper is still possible with a tighter, well-planned schedule.",
  },
  {
    question: "Can I prepare for JEE with school and boards together?",
    answer:
      "Yes. Much of the JEE syllabus overlaps with the Class 11–12 board syllabus. Our Class 12 program is planned around board dates so students can prepare for both.",
  },
  {
    question: "Do you offer a scholarship test?",
    answer:
      "Yes. T-MAT (Team Excellent Mentorship & Admission Test) offers up to 100% tuition scholarship based on merit. Registration is free, and you can contact us at +91 9942000371 for the next test date.",
  },
  {
    question: "Do you offer a free demo class?",
    answer:
      "Yes. You can attend a free demo class before enrolling. Book it through the enrollment form on this page or message us on WhatsApp at +91 9942000371.",
  },
  {
    question: "How do I choose between JEE Main and JEE Advanced coaching?",
    answer:
      "Most students prepare for both, since JEE Main is the qualifier for JEE Advanced. Choose a program that covers both patterns, then add Advanced-level practice if your target is an IIT.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Best JEE Coaching in Patna 2027 | Team Excellent Career Institute",
  description:
    "Best JEE coaching in Patna? Compare Class 11, 12 & dropper programs, fees, IITian faculty and how to choose. Team Excellent offers a free demo class.",
  keywords:
    "best JEE coaching in Patna, JEE coaching in Patna 2027, IIT JEE coaching Patna, Class 11 JEE coaching Patna, Class 12 JEE coaching Patna, JEE dropper batch Patna, Team Excellent Patna",
  path: "/best-jee-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/best-jee-coaching-in-patna",
    title: "Best JEE Coaching in Patna 2027 | Team Excellent Career Institute",
    description:
      "Best JEE coaching in Patna? Compare Class 11, 12 & dropper programs, fees, IITian faculty and how to choose. Team Excellent offers a free demo class.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Best JEE Coaching in Patna",
        path: "/best-jee-coaching-in-patna",
      },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "Best JEE Coaching in Patna: Programs, Fees & How to Choose",
        description:
          "Best JEE coaching in Patna? Compare Class 11, 12 & dropper programs, fees, IITian faculty and how to choose. Team Excellent offers a free demo class.",
        path: "/best-jee-coaching-in-patna",
        educationalLevel: "Class 11, Class 12 & JEE Dropper",
      }),
      buildFaqSchema(JEE_PAGE_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeView />
    </>
  );
}

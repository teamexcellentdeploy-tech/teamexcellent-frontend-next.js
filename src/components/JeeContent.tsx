"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ExternalLink,
  Award,
  MapPin,
  Calendar,
  PhoneCall,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import FAQSection from "./FAQSection";
import ExploreLinks from "@/components/ExploreLinks";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";

const EnrollmentForm = dynamic(() => import("@/components/EnrollmentForm"), {
  ssr: false,
});

const AT_A_GLANCE = [
  { detail: "Institute", info: "Team Excellent Career Institute, Patna" },
  {
    detail: "Lead Mentor",
    info: "Albert Newwel (M.Tech, IIT-BHU, Varanasi · 12+ years teaching)",
  },
  {
    detail: "JEE programs",
    info: "Class 11 (2-year), Class 12 (1-year), Dropper (1-year)",
  },
  { detail: "Other programs", info: "NEET UG, Foundation (Class 6–10)" },
  { detail: "Exams covered", info: "JEE Main, JEE Advanced" },
  {
    detail: "Test pattern",
    info: "Weekly tests in JEE Main (CBT) and JEE Advanced patterns",
  },
  {
    detail: "Scholarship",
    info: "Up to 100% tuition waiver via TE-MAT (free registration)",
  },
  {
    detail: "Address",
    info: "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar 800016",
  },
  { detail: "Free demo class", info: "Yes (book online or walk in)" },
];

const SIX_CHECKS = [
  {
    title: "1. Faculty who teach, not just qualify",
    desc: "An IIT degree helps, but ask who will teach your batch for the whole year and how long they have taught JEE.",
  },
  {
    title: "2. Batch size and doubt support",
    desc: "In a large batch, doubts pile up. Ask for the actual batch size and how doubts are cleared (same day, in person, or via doubt desks).",
  },
  {
    title: "3. A real test series with analysis",
    desc: "Tests only help if every student gets a mistake analysis. Look for regular tests in both JEE Main and JEE Advanced patterns.",
  },
  {
    title: "4. Verified, batch-wise results",
    desc: "Ask which programme each student attended and review the institute's documented IIT, NIT, and IIIT selections rather than vague claims.",
  },
  {
    title: "5. Syllabus plan and revision cycles",
    desc: "A good institute shares a structured plan and finishes the syllabus early enough for thorough revision and full-syllabus mocks.",
  },
  {
    title: "6. Transparent fees and written terms",
    desc: "Get the total fee breakdown, instalment options, and scholarship terms in writing before paying.",
  },
];

const WHY_CHOOSE_REASONS = [
  {
    num: "01",
    title: "Taught by IITian mentors",
    desc: "Concepts are best explained by people who have cleared the exam themselves. Led by Albert Newwel (M.Tech, IIT-BHU), our faculty knows what JEE rewards and where students typically lose marks.",
  },
  {
    num: "02",
    title: "Focused batches, so every student is seen",
    desc: "In an oversized hall, a student who is quietly falling behind goes unnoticed. Our classroom batches ensure mentors know each student's strengths and weak chapters.",
  },
  {
    num: "03",
    title: "Weekly tests with real analysis",
    desc: "Every week students take tests in JEE Main (CBT) and JEE Advanced patterns. Each result comes with a breakdown of why marks were lost—concept gap, calculation error, or time pressure.",
  },
  {
    num: "04",
    title: "Doubts cleared quickly",
    desc: "Unresolved doubts compound over a two-year course. Students bring attempted problems to daily 1-on-1 doubt desks so no chapter is left shaky.",
  },
  {
    num: "05",
    title: "Personal mentoring and parent updates",
    desc: "Mentors track attendance, test trends, and study habits, with scores accessible through the Student Portal and regular parent reviews.",
  },
  {
    num: "06",
    title: "A clear syllabus plan with revision cycles",
    desc: "We follow a structured calendar designed to complete the syllabus early enough for multiple revisions and full-syllabus CBT mock tests.",
  },
  {
    num: "07",
    title: "One institute for the whole journey",
    desc: "Students can start in Class 6–10 Foundation, move to the 2-year Class 11 program, continue through Class 12, or join the dropper batch under one consistent teaching approach.",
  },
  {
    num: "08",
    title: "Transparent fees & TE-MAT scholarships",
    desc: "Written fee breakdowns and instalment options are shared upfront before enrollment, with merit-based TE-MAT scholarships covering up to 100% of tuition.",
  },
  {
    num: "09",
    title: "Try before you pay",
    desc: "Attend a free demo class, meet the mentors, and see the classroom first. We encourage you to compare us with other Patna institutes on the same checklist.",
  },
];

const QUICK_COMPARISON_BOX = [
  {
    lookFor: "Faculty",
    atTeamExcellent: "IITian & NIT mentors led by Albert Newwel (IIT-BHU)",
  },
  {
    lookFor: "Tests",
    atTeamExcellent:
      "Weekly, JEE Main (CBT) & Advanced patterns, with Student Portal analysis",
  },
  {
    lookFor: "Doubt support",
    atTeamExcellent: "Daily 1-on-1 doubt-solving counters after class",
  },
  {
    lookFor: "Mentoring",
    atTeamExcellent: "Dedicated faculty mentoring and parent progress updates",
  },
  {
    lookFor: "Scholarships",
    atTeamExcellent: "Up to 100% tuition waiver via TE-MAT (free registration)",
  },
  {
    lookFor: "Trial",
    atTeamExcellent: "Free demo class before enrollment",
  },
  {
    lookFor: "Programs",
    atTeamExcellent: "Class 11, Class 12, Dropper, Foundation (6–10), NEET UG",
  },
];

const JEE_PROGRAMS = [
  {
    title: "IIT-JEE Complete Program (Class 11 · 2-Year)",
    desc: "Covers the full Class 11 and 12 Physics, Chemistry, and Mathematics syllabus with JEE Main and Advanced preparation built in from month one.",
    bestFor: "Class 11 students starting JEE preparation.",
    href: "/iit-jee-coaching-in-patna",
  },
  {
    title: "JEE Main Coaching",
    desc: "Focused preparation for the NTA computer-based test: syllabus mastery, previous-year questions, chapter-wise practice, and speed-accuracy drills.",
    bestFor: "Students targeting NITs/IIITs or qualifying for JEE Advanced.",
    href: "/jee-main-coaching-in-patna",
  },
  {
    title: "JEE Advanced Coaching",
    desc: "Multi-concept problem solving, advanced problem sets, and Advanced-pattern tests with IITian mentors reviewing each student's approach.",
    bestFor: "Students aiming for IIT admission.",
    href: "/jee-advanced-coaching-in-patna",
  },
  {
    title: "JEE Class 12 Program (1-Year)",
    desc: "Integrated preparation for Class 12 board exams and JEE Main & Advanced, planned around board dates, revision cycles, and tests.",
    bestFor: "Class 12 students, including those joining after Class 11.",
    href: "/jee-coaching-in-patna",
  },
  {
    title: "JEE Droppers (Repeater) Batch (1-Year)",
    desc: "Intensive 1-year course starting with diagnostic review to fix weak chapters, followed by daily practice, CBT mocks, and individual mentoring.",
    bestFor: "Students repeating JEE Main and Advanced after Class 12.",
    href: "/jee-dropper-coaching-in-patna",
  },
  {
    title: "Foundation Courses (Class 6–10)",
    desc: "Early preparation for JEE, NEET, and Olympiads, building concept clarity in Mathematics and Science before Class 11 begins.",
    bestFor: "School students in Classes 6 to 10.",
    href: "/class-6-to-10",
  },
];

const PROGRAM_SELECTOR = [
  {
    ifYouAre: "In Class 11 and starting JEE preparation",
    choose: "IIT-JEE Complete Program",
    href: "/iit-jee-coaching-in-patna",
  },
  {
    ifYouAre: "Aiming for an NIT or IIIT",
    choose: "JEE Main coaching",
    href: "/jee-main-coaching-in-patna",
  },
  {
    ifYouAre: "Aiming for an IIT",
    choose: "JEE Advanced coaching",
    href: "/jee-advanced-coaching-in-patna",
  },
  {
    ifYouAre: "In Class 12 with board exams ahead",
    choose: "JEE Class 12 program",
    href: "/jee-coaching-in-patna",
  },
  {
    ifYouAre: "Repeating the exam after Class 12",
    choose: "JEE Droppers batch",
    href: "/jee-dropper-coaching-in-patna",
  },
  {
    ifYouAre: "In Class 6–10",
    choose: "Foundation course",
    href: "/class-6-to-10",
  },
];

const FEE_PROGRAMS = [
  {
    program: "IIT-JEE Complete Program (Class 11)",
    duration: "2 years",
    scholarship: "Up to 100% via TE-MAT",
  },
  {
    program: "JEE Class 12",
    duration: "1 year",
    scholarship: "Up to 100% via TE-MAT",
  },
  {
    program: "JEE Droppers batch",
    duration: "1 year",
    scholarship: "Up to 100% via TE-MAT",
  },
  {
    program: "Foundation (Classes 6–10)",
    duration: "1 year",
    scholarship: "Up to 100% via TE-MAT",
  },
];

const CLASSROOM_VS_ONLINE = [
  {
    factor: "Discipline",
    classroom: "Fixed schedule and classroom peers",
    online: "Needs strong self-control",
  },
  {
    factor: "Doubt solving",
    classroom: "In person, daily at doubt desks",
    online: "Depends on the platform",
  },
  {
    factor: "Travel",
    classroom: "Daily commute in Patna",
    online: "None",
  },
  {
    factor: "Cost",
    classroom: "Includes classroom labs & print modules",
    online: "Usually lower",
  },
  {
    factor: "Best for",
    classroom: "Students who need structure & mentoring",
    online: "Students outside Patna or with limited time",
  },
];

const JEE_FAQS = [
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
      "Fees vary by institute, programme duration and scholarship eligibility. At Team Excellent, request a written fee breakdown from our Patna admissions desk for your chosen batch, with merit-based scholarships of up to 100% of tuition available through TE-MAT.",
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
      "Yes. TE-MAT (Team Excellent Mentorship & Admission Test) offers up to 100% tuition scholarship based on merit. Registration is free, and you can contact us at +91 9942000371 for the next test date.",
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

export default function JeeContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState("JEE");

  const handleOpenModal = (course = "JEE") => {
    setModalCourse(course);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full bg-white">
      {/* 1. Hero Section */}
      <ProgramHero
        eyebrow="By Albert Newwel (M.Tech, IIT-BHU · 12+ Yrs) · Saketpuri, Patna"
        headingLine1="Best JEE Coaching in Patna:"
        headingLine2="Programs, Fees & How to Choose"
        rotatingKeywords={[
          "Programs, Fees & How to Choose",
          "IIT-JEE Main & Advanced Patna",
          "Class 11, 12 & Dropper Batches",
          "Free Demo & TE-MAT Scholarship",
        ]}
        subtitle="The best JEE coaching in Patna is the one that fits your target (IIT or NIT), your current class, your budget and your learning style. Team Excellent Career Institute offers IIT-JEE Main & Advanced coaching in Patna for Class 11, Class 12 and dropper students, taught by IITian mentors, with weekly tests, doubt support and personal mentoring."
        accent="plum"
        defaultSlide="jee"
        primaryCtaLabel="Book a Free Demo Class"
        secondaryCtaLabel="Request Fee & Batch Details"
        enrollCourse="JEE"
      />

      <InPageJumpLinks
        items={[
          { label: "At a Glance", href: "#at-a-glance" },
          { label: "How to Choose", href: "#what-to-check" },
          { label: "JEE Programs", href: "#programs" },
          { label: "Fees & TE-MAT", href: "#fees-te-mat" },
          { label: "How We Teach", href: "#how-we-teach" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />

      {/* 2. Team Excellent at a Glance */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                Quick Overview
              </span>
              <h2 id="at-a-glance" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                Team Excellent at a glance
              </h2>
            </div>
            <a
              href="https://wa.me/919942000371"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-600/40 bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-semibold transition-colors w-fit"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp us: +91 9942000371</span>
            </a>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                  <th className="py-3.5 px-5 w-1/3">Detail</th>
                  <th className="py-3.5 px-5">Information</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                {AT_A_GLANCE.map((row) => (
                  <tr key={row.detail}>
                    <td className="py-3.5 px-5 font-semibold text-[#1E1B4B]">
                      {row.detail}
                    </td>
                    <td className="py-3.5 px-5">{row.info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. What to Look For in the Best JEE Coaching in Patna */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-700">
              Buyer’s Guide
            </span>
            <h2 id="what-to-check" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
              What to look for in the best JEE coaching in Patna
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 mt-3 leading-relaxed">
              With so many institutes in the city, hoardings and rank lists make
              most of them look alike. These six checks separate them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SIX_CHECKS.map((item) => (
              <div
                key={item.title}
                className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6"
              >
                <h3 className="font-bold text-base text-[#1E1B4B] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm font-medium text-zinc-700 bg-[#F8F8FA] border border-zinc-200 rounded-xl p-4">
            <strong className="text-[#1E1B4B]">Our advice:</strong> attend demo
            classes at two or three institutes, ours included, and compare them
            on these six points before you decide.
          </p>
        </div>
      </section>

      {/* 4. Why Choose Team Excellent for JEE Coaching in Patna? */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Why Team Excellent
            </span>
            <h2 className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight">
              Why Choose Team Excellent for JEE Coaching in Patna?
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 mt-3 leading-relaxed bg-white border border-zinc-200 rounded-xl p-5">
              Students choose Team Excellent Career Institute for IITian
              mentors, focused batches, weekly tests with mistake analysis,
              daily doubt support and personal mentoring, all in one Patna
              campus covering JEE Main &amp; Advanced for Class 11, Class 12 and
              dropper students. A free demo class lets you judge the teaching
              before you pay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {WHY_CHOOSE_REASONS.map((reason) => (
              <div
                key={reason.num}
                className="bg-white border border-zinc-200 rounded-xl p-6"
              >
                <span className="text-xs font-bold text-[#522871] tabular-nums">
                  {reason.num}
                </span>
                <h3 className="font-bold text-base text-[#1E1B4B] mt-1.5 mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Quick Comparison Box + Who It Is Best For */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 overflow-x-auto bg-white rounded-2xl border border-zinc-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                    <th className="py-3.5 px-5">What students look for</th>
                    <th className="py-3.5 px-5">At Team Excellent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                  {QUICK_COMPARISON_BOX.map((row) => (
                    <tr key={row.lookFor}>
                      <td className="py-3.5 px-5 font-semibold text-[#1E1B4B]">
                        {row.lookFor}
                      </td>
                      <td className="py-3.5 px-5">{row.atTeamExcellent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col justify-between space-y-5">
              <div>
                <h3 className="font-bold text-base text-[#1E1B4B] mb-2.5">
                  A good fit if you:
                </h3>
                <ul className="space-y-2 text-sm text-zinc-700">
                  {[
                    "Want personal attention rather than a crowded lecture hall",
                    "Live in Patna or nearby and prefer classroom learning",
                    "Want a structured plan from Class 11 or a focused dropper year",
                    "Value regular CBT/Advanced testing and error analysis",
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-zinc-200">
                <h3 className="font-bold text-sm text-[#1E1B4B] mb-2">
                  Consider other options if you:
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 list-disc pl-5">
                  <li>
                    Prefer a Kota-style campus with thousands of peers in one
                    batch
                  </li>
                  <li>
                    Need a 100% online, self-paced program without classroom
                    attendance
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our JEE Programs in Patna */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Academic Courses
            </span>
            <h2 id="programs" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
              Our JEE programs in Patna
            </h2>
            <p className="text-sm text-zinc-700 mt-2 max-w-3xl">
              Compare every track below or view our dedicated{" "}
              <Link
                href="/iit-jee-coaching-in-patna"
                className="font-semibold text-[#522871] underline underline-offset-4"
              >
                IIT JEE coaching in Patna
              </Link>{" "}
              roadmap from Class 11 to JoSAA counselling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {JEE_PROGRAMS.map((prog) => (
              <div
                key={prog.title}
                className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-lg text-[#1E1B4B] mb-2">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed mb-3">
                    {prog.desc}
                  </p>
                  <p className="text-xs font-medium text-zinc-700">
                    <strong className="text-[#1E1B4B]">Best for:</strong>{" "}
                    {prog.bestFor}
                  </p>
                </div>
                <Link
                  href={prog.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#522871] hover:underline"
                >
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Which program is right for you? */}
          <h3 className="text-xl font-bold text-[#1E1B4B] mb-4">
            Which program is right for you?
          </h3>
          <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                  <th className="py-3.5 px-5 w-1/2">If you are...</th>
                  <th className="py-3.5 px-5">Choose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                {PROGRAM_SELECTOR.map((row) => (
                  <tr key={row.ifYouAre}>
                    <td className="py-3.5 px-5 font-medium text-[#1E1B4B]">
                      {row.ifYouAre}
                    </td>
                    <td className="py-3.5 px-5">
                      <Link
                        href={row.href}
                        className="font-semibold text-[#522871] hover:underline inline-flex items-center gap-1.5"
                      >
                        {row.choose}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. JEE Coaching Fees in Patna & How We Teach */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#b72e2f]">
                  Fees &amp; TE-MAT Scholarship
                </span>
                <h2 id="fees-te-mat" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                  JEE coaching fees in Patna
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/scholarship"
                  className="px-4 py-2 rounded-lg bg-[#b72e2f] hover:bg-[#962526] text-white text-xs font-semibold transition-colors"
                >
                  Apply for TE-MAT Scholarship
                </Link>
                <button
                  type="button"
                  onClick={() => handleOpenModal("JEE")}
                  className="px-4 py-2 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-[#1E1B4B] text-xs font-semibold transition-colors"
                >
                  Request Written Fee Breakdown
                </button>
              </div>
            </div>

            <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                    <th className="py-3.5 px-5">Program</th>
                    <th className="py-3.5 px-5">Duration</th>
                    <th className="py-3.5 px-5">Fee &amp; Scholarship</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                  {FEE_PROGRAMS.map((row) => (
                    <tr key={row.program}>
                      <td className="py-3.5 px-5 font-semibold text-[#1E1B4B]">
                        {row.program}
                      </td>
                      <td className="py-3.5 px-5">{row.duration}</td>
                      <td className="py-3.5 px-5">
                        {row.scholarship} · Request batch fee sheet at admission
                        desk
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 mt-4">
              Fees, instalment schedules, and applicable terms are provided in
              writing by our Patna admissions desk before enrollment.
            </p>
          </div>

          {/* How we teach */}
          <div>
            <h2 id="how-we-teach" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-6 scroll-mt-24">
              How we teach
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Concept first",
                  desc: "Each chapter starts with the idea behind the formula so students can solve unfamiliar questions.",
                },
                {
                  title: "Layered practice",
                  desc: "NCERT-level, then JEE Main level, then JEE Advanced level so students progress systematically.",
                },
                {
                  title: "Weekly tests and analysis",
                  desc: "Every test is reviewed to find whether marks were lost to concept gaps, calculation slips, or time pressure.",
                },
                {
                  title: "Doubt clearing",
                  desc: "Daily in-person doubt desks after classroom hours for worked solutions and step-by-step checks.",
                },
                {
                  title: "Mentoring & parent updates",
                  desc: "Faculty mentors track test trends and attendance, sharing updates through the Student Portal and parent reviews.",
                },
                {
                  title: "Planned revision cycles",
                  desc: "Structured syllabus calendar leaving time for chapter revision and full-syllabus CBT mock exams.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-zinc-200 rounded-xl p-5"
                >
                  <h3 className="font-bold text-base text-[#1E1B4B] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Verified JEE Results (Engineering Only) */}
      <StudentShowcaseSection
        variant="editorial-grid"
        category="jee"
        title="Our JEE results from Patna classrooms"
        subtitle="Documented engineering selections across IITs, IIITs, and NITs from Team Excellent Career Institute."
      />
      <div className="w-full bg-[#F8F8FA] pb-12 -mt-6 px-6 text-center border-b border-zinc-200">
        <Link
          href="/result/jee"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          View All JEE Results
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 8. Classroom vs Online, When to Start & Exam Guide */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-6">
              Classroom coaching vs online JEE coaching
            </h2>
            <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                    <th className="py-3.5 px-5">Factor</th>
                    <th className="py-3.5 px-5">Classroom (Patna)</th>
                    <th className="py-3.5 px-5">Online</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                  {CLASSROOM_VS_ONLINE.map((row) => (
                    <tr key={row.factor}>
                      <td className="py-3.5 px-5 font-semibold text-[#1E1B4B]">
                        {row.factor}
                      </td>
                      <td className="py-3.5 px-5">{row.classroom}</td>
                      <td className="py-3.5 px-5">{row.online}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#F8F8FA] border border-zinc-200 rounded-2xl p-7">
              <h2 className="text-xl font-bold text-[#1E1B4B] mb-3">
                When should you start JEE preparation?
              </h2>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Start in Class 9–10 with a{" "}
                <Link
                  href="/class-6-to-10"
                  className="font-semibold text-[#522871] underline underline-offset-2"
                >
                  foundation course
                </Link>
                , or at the beginning of Class 11 at the latest. The JEE
                syllabus spans two years of Physics, Chemistry, and Mathematics.
                Starting in Class 11 leaves room for two revisions. Starting in
                Class 12 is still possible, though the schedule is tighter. If
                you are a dropper, spend the first month diagnosing and fixing
                weak chapters rather than rushing new material.
              </p>
            </div>

            <div className="bg-[#F8F8FA] border border-zinc-200 rounded-2xl p-7">
              <h2 className="text-xl font-bold text-[#1E1B4B] mb-3">
                JEE Main vs JEE Advanced: quick guide
              </h2>
              <ul className="space-y-2 text-sm text-zinc-700 leading-relaxed mb-4">
                <li>
                  <strong className="text-[#1E1B4B]">JEE Main</strong> is
                  conducted by the National Testing Agency (NTA) as a
                  computer-based test for NITs, IIITs, and qualifying for JEE
                  Advanced.
                </li>
                <li>
                  <strong className="text-[#1E1B4B]">JEE Advanced</strong> is
                  the entrance exam for IITs, open only to candidates who qualify
                  through JEE Main.
                </li>
                <li>
                  Seat allocation for both is done through{" "}
                  <strong className="text-[#1E1B4B]">JoSAA counselling</strong>.
                </li>
              </ul>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#522871]">
                <a
                  href="https://jeemain.nta.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  NTA JEE Main <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://jeeadv.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  JEE Advanced <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://josaa.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  JoSAA Counselling <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Where to Find Us in Patna */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Visit Our Campus
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B]">
              Where to find us in Patna
            </h2>
            <p className="text-sm text-zinc-700 leading-relaxed">
              <strong className="text-[#1E1B4B]">
                Team Excellent Career Institute
              </strong>
              <br />
              Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri,
              Patna, Bihar 800016
            </p>
            <p className="text-sm text-zinc-700">
              <strong className="text-[#1E1B4B]">Phone / WhatsApp:</strong>{" "}
              <a href="tel:+919942000371" className="text-[#522871] font-medium">
                +91 9942000371
              </a>{" "}
              /{" "}
              <a href="tel:+919942000372" className="text-[#522871] font-medium">
                +91 9942000372
              </a>
              <br />
              <strong className="text-[#1E1B4B]">Timings:</strong> Mon – Sat,
              8:00 AM – 8:00 PM
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-[#1E1B4B] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Directions &amp; Counseling</span>
              </Link>
              <button
                type="button"
                onClick={() => handleOpenModal("JEE")}
                className="px-4 py-2.5 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Free Demo</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <iframe
              title="Team Excellent Career Institute Saketpuri Patna Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d987.0497092879885!2d85.1745586266339!3d25.603191956602565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed59b5551402f9%3A0xe2541514fd06ba5a!2sTeam%20Excellent-%20Top%20%26%20Best%20Coaching%20in%20Patna%20for%20Class%2011th%2C%2012th%2C%20IIT%20JEE%20%26%20NEET!5e1!3m2!1sen!2sin!4v1755712045191!5m2!1sen!2sin"
              width="100%"
              height="320"
              className="rounded-2xl border border-zinc-200 bg-white"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <InlineEnquirySection defaultCourse="Class 11 Studying (for Engineering)" />
      <FAQSection faqs={JEE_FAQS} title="Frequently asked questions" />

      {/* 11. Ready to Start CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F8FA] border-t border-zinc-200">
        <div className="max-w-5xl mx-auto bg-[#522871] rounded-2xl p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold mb-2">Ready to start?</h2>
            <p className="text-purple-100 text-sm leading-relaxed">
              Book a free demo class at Team Excellent. See the classroom, meet
              the mentors and ask about fees and batches before you decide.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenModal("JEE")}
              className="px-6 py-3 rounded-lg bg-white hover:bg-purple-50 text-[#522871] font-semibold text-sm transition-colors inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Demo Class</span>
            </button>
            <a
              href="https://wa.me/919942000371"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-sm transition-colors inline-flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>WhatsApp +91 9942000371</span>
            </a>
          </div>
        </div>
      </section>

      <ExploreLinks />

      <EnrollmentForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialCourse={modalCourse}
      />
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Calendar,
  PhoneCall,
  CheckCircle2,
  MessageCircle,
  BookOpen,
} from "lucide-react";
import FAQSection from "./FAQSection";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import { JEE_ACHIEVERS } from "@/lib/toppersData";

const EnrollmentForm = dynamic(() => import("@/components/EnrollmentForm"), {
  ssr: false,
});

const AT_A_GLANCE = [
  {
    detail: "Focus",
    info: "JEE Advanced (IITs), with JEE Main preparation built in",
  },
  {
    detail: "Programs",
    info: "Class 11 (2-year), Class 12 (1-year), Dropper (1-year), Main & Advanced track",
  },
  {
    detail: "Faculty",
    info: "Senior IITian mentors led by Albert Newwel (M.Tech, IIT-BHU · 12+ years)",
  },
  {
    detail: "Tests",
    info: "Weekly chapter tests, cumulative part tests, full-length mock CBTs, Advanced double papers",
  },
  {
    detail: "Doubt support",
    info: "Daily 1-on-1 doubt desk with senior faculty",
  },
  {
    detail: "Scholarship",
    info: "Up to 100% tuition waiver through the TE-MAT exam (free registration)",
  },
  {
    detail: "Address",
    info: "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar 800016",
  },
  { detail: "Timings", info: "Mon–Sat, 8:00 AM–8:00 PM (Sunday closed)" },
  { detail: "Phone", info: "+91 9942000371, +91 9942000372" },
];

const PREP_COMPARISON = [
  {
    dim: "Core skill",
    main: "Speed and accuracy",
    advanced: "Conceptual depth and analytical reasoning",
  },
  {
    dim: "Question style",
    main: "Timed CBT application questions",
    advanced: "Multi-concept, multi-step problems",
  },
  {
    dim: "What we train",
    main: "Timed drills, error-free calculation, NTA-style mocks",
    advanced: "Multi-concept integration across chapters",
  },
  {
    dim: "Question formats",
    main: "Standard MCQ & numerical CBT formats",
    advanced: "Numerical integers, matrix-match, passages, multi-correct",
  },
  {
    dim: "Mock tests",
    main: "NTA-interface CBT mocks",
    advanced: "Back-to-back double papers simulating the full exam day",
  },
  {
    dim: "Typical goal",
    main: "NITs, IIITs, and qualifying for JEE Advanced",
    advanced: "IIT admission",
  },
];

const SIX_STAGE_CYCLE = [
  {
    num: "01",
    title: "Concept",
    desc: "Build strong fundamentals through structured classroom teaching: derivations, organic reaction mechanisms and calculus proofs.",
  },
  {
    num: "02",
    title: "Practice",
    desc: "Topic-wise assignments in three levels: Level 1 (Board/Main), Level 2 (Advanced single-correct) and Level 3 (multi-correct and matrix-match), plus PYQs.",
  },
  {
    num: "03",
    title: "Test",
    desc: "Weekly chapter tests, cumulative part tests and full-syllabus mocks, including Advanced-pattern double papers.",
  },
  {
    num: "04",
    title: "Analyse",
    desc: "A diagnostic report on speed, accuracy and weak concepts after every test, with weekly progress reviews.",
  },
  {
    num: "05",
    title: "Improve",
    desc: "Targeted revision, extra practice sheets and the daily 1-on-1 doubt desk.",
  },
  {
    num: "06",
    title: "Repeat",
    desc: "The cycle runs continuously through the entire course for steady problem-solving maturity.",
  },
];

const STUDY_MATERIALS = [
  {
    title: "Classroom notes",
    desc: "Concept-rich theory booklets with NCERT plus JEE Advanced derivations and solved examples.",
  },
  {
    title: "Graded practice sheets",
    desc: "Level 1 to Level 3 question banks including assertion-reasoning, multi-correct, and numerical-answer problems.",
  },
  {
    title: "Daily Practice Problems (DPPs)",
    desc: "10–15 timed questions after each lecture, with next-day 1-on-1 doubt clearing.",
  },
  {
    title: "PYQ workbooks",
    desc: "Chapter-wise JEE Main and Advanced questions with step-by-step worked solutions and weightage trends.",
  },
  {
    title: "Full-length CBT mocks",
    desc: "NTA-style interface, sectional timers, negative marking, and diagnostic performance reports.",
  },
  {
    title: "Revision kit",
    desc: "Formula handbooks, organic reaction charts, and mind-maps for exam week.",
  },
];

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
      "Fees depend on the program (Class 11, Class 12 or dropper) and any scholarship. Module books and CBT mock tests are included, and scholarships of up to 100% are available through the TE-MAT exam. Call +91 9942000371 for the current written fee structure.",
  },
  {
    question: "How can I join JEE Advanced coaching at Team Excellent?",
    answer:
      "Submit an online enquiry, take academic counselling, appear for the TE-MAT scholarship test, choose your batch and begin. You can also visit the Saketpuri campus or call +91 9942000371.",
  },
  {
    question: "When is JEE Advanced 2027?",
    answer:
      "According to IIT Delhi's official press release, JEE (Advanced) 2027 is scheduled for Sunday, May 23, 2027, with IIT Delhi as the organising institute. Registration dates are announced on jeeadv.ac.in.",
  },
];

export default function JeeAdvancedContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState("JEE Advanced");

  const handleOpenModal = (course = "JEE Advanced") => {
    setModalCourse(course);
    setIsModalOpen(true);
  };

  // Separate IIT selections (JEE Advanced) from NIT/IIIT selections (JEE Main) accurately
  const iitSelections = JEE_ACHIEVERS.filter((s) =>
    s.college.startsWith("IIT")
  );
  const nitIiitSelections = JEE_ACHIEVERS.filter(
    (s) => s.college.startsWith("NIT") || s.college.startsWith("IIIT")
  );

  return (
    <div className="w-full bg-white">
      {/* 1. Hero Section */}
      <ProgramHero
        eyebrow="By Albert Newwel (M.Tech, IIT-BHU · 12+ Yrs) · Saketpuri, Patna"
        headingLine1="JEE Advanced Coaching in Patna:"
        headingLine2="Multi-Concept Mastery for IIT"
        rotatingKeywords={[
          "Multi-Concept Mastery for IIT",
          "Double-Paper Advanced Mocks",
          "Level 1–3 Graded Sheets",
          "Daily 1-on-1 Doubt Desk",
        ]}
        subtitle="JEE Advanced is the entrance exam for the IITs. It rewards deep understanding and multi-concept problem solving, not formula recall. Team Excellent Career Institute trains students on advanced problem sets, previous IIT paper patterns and timed double-paper mocks, mentored by senior IITians with a daily 1-on-1 doubt desk."
        accent="plum"
        defaultSlide="jee"
        primaryCtaLabel="Book a Free Demo Class"
        secondaryCtaLabel="Request Fee & Batch Info"
        enrollCourse="JEE Advanced"
      />

      <InPageJumpLinks
        items={[
          { label: "At a Glance", href: "#at-a-glance" },
          { label: "Main vs Advanced", href: "#main-vs-advanced" },
          { label: "IIT Selections", href: "#iit-selections" },
          { label: "Study Material", href: "#study-material" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />

      {/* 2. JEE Advanced Coaching at a Glance */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                Program Overview
              </span>
              <h2 id="at-a-glance" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                JEE Advanced coaching at Team Excellent at a glance
              </h2>
            </div>
            <a
              href="tel:+919942000371"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-300 bg-white text-[#1E1B4B] hover:border-[#522871] text-xs font-semibold transition-colors w-fit"
            >
              <PhoneCall className="w-4 h-4 text-[#522871]" />
              <span>Call +91 9942000371</span>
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

      {/* 3. What is JEE Advanced? Key Facts for 2027 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                  Official Exam Details
                </span>
                <h2 className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight">
                  What is JEE Advanced? Key facts for 2027
                </h2>
              </div>
              <a
                href="https://jeeadv.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#522871] hover:underline w-fit"
              >
                Official JEE Advanced Portal (jeeadv.ac.in)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "Date & organiser (2027)",
                  desc: "IIT Delhi's official press release announces JEE (Advanced) 2027 on Sunday, May 23, 2027, with IIT Delhi as the organising institute.",
                },
                {
                  title: "Who can appear",
                  desc: "Candidates who qualify in JEE Main 2027 and rank among the prescribed top qualifiers (top 2,50,000) are eligible.",
                },
                {
                  title: "Maximum attempts",
                  desc: "A candidate is allowed a maximum of two attempts in two consecutive years.",
                },
                {
                  title: "Two compulsory papers",
                  desc: "The exam consists of Paper 1 and Paper 2 (3 hours each), both covering Physics, Chemistry and Mathematics.",
                },
                {
                  title: "Multi-concept formats",
                  desc: "Questions include multi-correct MCQs, numerical integers, matrix-match, and paragraph-based analytical problems.",
                },
                {
                  title: "Seat allotment",
                  desc: "After JEE Advanced ranks are announced, IIT seats are allotted through JoSAA counselling. Always verify updates on jeeadv.ac.in.",
                },
              ].map((fact) => (
                <div
                  key={fact.title}
                  className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-5"
                >
                  <h3 className="font-bold text-sm text-[#1E1B4B] mb-1.5">
                    {fact.title}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {fact.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* JEE Main vs JEE Advanced: What Changes in Preparation */}
          <div>
            <h2 id="main-vs-advanced" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-3 scroll-mt-24">
              JEE Main vs JEE Advanced: what changes in preparation
            </h2>
            <p className="text-sm text-zinc-700 mb-6">
              You cannot skip JEE Main on the way to Advanced, so our{" "}
              <Link
                href="/iit-jee-coaching-in-patna"
                className="font-semibold text-[#522871] underline underline-offset-2"
              >
                IIT JEE coaching in Patna
              </Link>{" "}
              trains for both alongside{" "}
              <Link
                href="/jee-main-coaching-in-patna"
                className="font-semibold text-[#522871] underline underline-offset-2"
              >
                JEE Main coaching in Patna
              </Link>
              .
            </p>
            <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                    <th className="py-3.5 px-5 w-1/5">Dimension</th>
                    <th className="py-3.5 px-5 w-2/5 text-[#522871]">
                      JEE Main preparation
                    </th>
                    <th className="py-3.5 px-5 w-2/5 text-[#522871]">
                      JEE Advanced preparation
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                  {PREP_COMPARISON.map((row) => (
                    <tr key={row.dim}>
                      <td className="py-3.5 px-5 font-semibold text-[#1E1B4B]">
                        {row.dim}
                      </td>
                      <td className="py-3.5 px-5">{row.main}</td>
                      <td className="py-3.5 px-5">{row.advanced}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How We Prepare Students for JEE Advanced */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              6-Stage Training Loop
            </span>
            <h2 className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight">
              How we prepare students for JEE Advanced
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SIX_STAGE_CYCLE.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-zinc-200 rounded-xl p-6"
              >
                <span className="text-xs font-bold text-[#522871] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-bold text-lg text-[#1E1B4B] mt-1.5 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Verified JEE Selections (IITs separated cleanly from NITs/IIITs) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                Verified Outcomes
              </span>
              <h2 id="iit-selections" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                Our JEE results: IIT &amp; NIT/IIIT selections
              </h2>
              <p className="text-sm text-zinc-700 mt-2">
                IIT admissions (via JEE Advanced) and NIT/IIIT admissions (via
                JEE Main) are listed separately below.
              </p>
            </div>
            <Link
              href="/result/jee"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white text-xs font-semibold transition-colors w-fit"
            >
              View All Results
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* JEE Advanced: IIT Selections */}
          <div>
            <h3 className="text-lg font-bold text-[#1E1B4B] mb-4">
              JEE Advanced: IIT Selections
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {iitSelections.map((student) => (
                <div
                  key={student.image}
                  className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-4 flex items-center gap-3.5"
                >
                  <div className="relative w-14 h-16 shrink-0 rounded-lg overflow-hidden bg-white border border-zinc-200">
                    <Image
                      src={student.image}
                      alt={`${student.name} - ${student.college}`}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#1E1B4B]">
                      {student.name}
                    </div>
                    <div className="text-xs font-semibold text-[#522871] mt-0.5">
                      {student.college}
                    </div>
                    <div className="text-[11px] text-zinc-600 mt-0.5">
                      IIT Selection
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* JEE Main: NIT / IIIT Selections */}
          <div>
            <h3 className="text-lg font-bold text-[#1E1B4B] mb-4">
              JEE Main: NIT &amp; IIIT Selections
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {nitIiitSelections.map((student) => (
                <div
                  key={student.image}
                  className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-4 flex items-center gap-3.5"
                >
                  <div className="relative w-14 h-16 shrink-0 rounded-lg overflow-hidden bg-white border border-zinc-200">
                    <Image
                      src={student.image}
                      alt={`${student.name} - ${student.college}`}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#1E1B4B]">
                      {student.name}
                    </div>
                    <div className="text-xs font-semibold text-[#522871] mt-0.5">
                      {student.college}
                    </div>
                    <div className="text-[11px] text-zinc-600 mt-0.5">
                      JEE Main Selection
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Study Material & Test Series + JEE Advanced Programs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 id="study-material" className="text-3xl font-bold text-[#1E1B4B] tracking-tight scroll-mt-24">
                  Study material and test series
                </h2>
                <p className="text-sm text-zinc-700 mt-1">
                  Included for classroom students with no separate material fee.
                </p>
              </div>
              <Link
                href="/study-material"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#522871] hover:underline w-fit"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Explore Study Material Center</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {STUDY_MATERIALS.map((item) => (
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

          {/* Programs & Fit Check */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-[#1E1B4B] mb-4">
                JEE Advanced programs at Team Excellent
              </h2>
              <div className="divide-y divide-zinc-200 text-sm">
                {[
                  {
                    name: "JEE Coaching for Class 11 (2 years)",
                    forWho: "Early starters aiming for an IIT",
                    href: "/iit-jee-coaching-in-patna",
                  },
                  {
                    name: "JEE Coaching for Class 12 (1 year)",
                    forWho: "Boards plus JEE Main & Advanced together",
                    href: "/jee-coaching-in-patna",
                  },
                  {
                    name: "JEE Dropper Coaching (1 year)",
                    forWho: "Repeaters aiming to improve rank",
                    href: "/jee-dropper-coaching-in-patna",
                  },
                  {
                    name: "Compare All JEE Batches in Patna",
                    forWho: "Full fee, timetable & programme comparison",
                    href: "/best-jee-coaching-in-patna",
                  },
                ].map((prog) => (
                  <div
                    key={prog.name}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-semibold text-[#1E1B4B]">
                        {prog.name}
                      </div>
                      <div className="text-xs text-zinc-600">{prog.forWho}</div>
                    </div>
                    <Link
                      href={prog.href}
                      className="text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[#1E1B4B] mb-3">
                  Who is this program for?
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-2">
                  A good fit if you:
                </p>
                <ul className="space-y-2 text-sm text-zinc-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Are aiming for an IIT and want preparation for Main and
                      Advanced together
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Want focused batches with direct access to senior faculty
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Learn best with regular double-paper mocks and written
                      feedback
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-zinc-200">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-2">
                  Consider other options if you:
                </p>
                <ul className="space-y-1.5 text-sm text-zinc-700 list-disc pl-5">
                  <li>Want a very large peer group of thousands of students</li>
                  <li>Need a fully online, self-paced course</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Admission Process + Campus Map */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Visit Us in Patna
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B]">
              Saketpuri Campus &amp; Admission Steps
            </h2>
            <ol className="space-y-1.5 text-sm text-zinc-700 list-decimal pl-5">
              <li>Submit an online enquiry or call +91 9942000371</li>
              <li>Attend 1-on-1 academic counselling &amp; a free demo class</li>
              <li>Take the TE-MAT scholarship test (up to 100% tuition waiver)</li>
              <li>Review written fee breakdown &amp; select your batch</li>
            </ol>
            <p className="text-sm text-zinc-700 pt-2">
              <strong className="text-[#1E1B4B]">Address:</strong> Near NMCH
              College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar
              800016
              <br />
              <strong className="text-[#1E1B4B]">Timings:</strong> Mon–Sat,
              8:00 AM–8:00 PM (Sunday closed)
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-[#1E1B4B] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Directions &amp; Counseling</span>
              </Link>
              <button
                type="button"
                onClick={() => handleOpenModal("JEE Advanced")}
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
              className="rounded-2xl border border-zinc-200 bg-[#F8F8FA]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <InlineEnquirySection defaultCourse="Class 12 Studying (for Engineering)" />
      <FAQSection faqs={JEE_ADV_FAQS} title="Frequently asked questions" />

      {/* 9. Ready to Start CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F8FA] border-t border-zinc-200">
        <div className="max-w-5xl mx-auto bg-[#522871] rounded-2xl p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold mb-2">
              Ready to start JEE Advanced preparation?
            </h2>
            <p className="text-purple-100 text-sm leading-relaxed">
              Book a free demo class at Team Excellent. Meet the mentors, see a
              mock-test report and get a clear plan for your target.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenModal("JEE Advanced")}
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
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp +91 9942000371</span>
            </a>
          </div>
        </div>
      </section>

      <EnrollmentForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialCourse={modalCourse}
      />
    </div>
  );
}

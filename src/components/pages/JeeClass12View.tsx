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
  BookOpen,
  Award,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustedSection from "@/components/TrustedSection";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import ExploreLinks from "@/components/ExploreLinks";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import { JEE_ACHIEVERS } from "@/lib/toppersData";

const EnrollmentForm = dynamic(() => import("@/components/EnrollmentForm"), {
  ssr: false,
});

const AT_A_GLANCE = [
  {
    detail: "Programs",
    info: "Foundation (Class 6–10), Class 11 (2-year), Class 12 (1-year), Dropper (1-year)",
  },
  { detail: "Exams", info: "JEE Main, JEE Advanced" },
  {
    detail: "Faculty",
    info: "Senior mentors led by Albert Newwel (M.Tech, IIT-BHU · 12+ yrs teaching)",
  },
  { detail: "Batch size", info: "Focused batches, average 40 students" },
  {
    detail: "Tests",
    info: "Chapter, part-syllabus and full-syllabus tests, JEE Main and Advanced mocks",
  },
  { detail: "Doubt support", info: "Daily doubt desk with 1-on-1 faculty time" },
  { detail: "Scholarship", info: "Up to 100% via TE-MAT (free registration)" },
  {
    detail: "Address",
    info: "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar 800016",
  },
  { detail: "Timings", info: "Mon–Sat, 8:00 AM–8:00 PM" },
  { detail: "Phone", info: "+91 9942000371, +91 9942000372" },
];

const JEE_PROGRAMS = [
  {
    program: "JEE Foundation (Class 6–10)",
    whoFor: "Early starters",
    focus:
      "School and NCERT coverage, analytical thinking, logical reasoning, and a base for JEE/NEET",
    href: "/class-6-to-10",
  },
  {
    program: "Class 11 JEE Program (2-year)",
    whoFor: "Students starting dedicated JEE preparation with Class 11",
    focus:
      "Full Class 11–12 syllabus, core concepts, structured practice sheets, balancing school boards",
    href: "/iit-jee-coaching-in-patna",
  },
  {
    program: "Class 12 JEE Program (1-year)",
    whoFor: "Students completing Class 12 and preparing for JEE",
    focus:
      "Board preparation, complete JEE Main/Advanced syllabus, PYQs, Class 11 revision capsules, full mocks",
    href: "/admission",
  },
  {
    program: "JEE Dropper Program (1-year)",
    whoFor: "Students repeating the exam after Class 12",
    focus: "Full syllabus revision, weak-topic diagnostics, and test strategy",
    href: "/jee-dropper-coaching-in-patna",
  },
];

const SUBJECT_COVERAGE = [
  {
    subject: "Physics",
    topics:
      "Mechanics, Electrodynamics, Modern Physics, Thermodynamics, Optics, Waves, and numerical problem solving.",
  },
  {
    subject: "Chemistry",
    topics:
      "Physical (numerical calculations & applications), Organic (named reactions, mechanisms, structural analysis), and Inorganic (periodic trends, coordination chemistry, NCERT core).",
  },
  {
    subject: "Mathematics",
    topics:
      "Algebra, Calculus, Coordinate Geometry, Trigonometry, Vectors and 3D Geometry, Probability, and Complex Numbers.",
  },
];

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
      "Yes. The TE-MAT scholarship test offers scholarships of up to 100% based on performance. Call +91 9942000371 for the next date.",
  },
  {
    question: "What is the fee for JEE coaching in Patna?",
    answer:
      "Fees vary by program duration and TE-MAT scholarship eligibility. Module books and CBT mocks are included; contact our Patna admission desk on +91 9942000371 for the current written fee breakdown and instalment options.",
  },
  {
    question: "How can I take admission to Team Excellent?",
    answer:
      "Submit an enquiry, attend counselling, choose your course, complete registration and receive your batch allocation. You can also visit us at Saketpuri or call +91 9942000371.",
  },
];

export default function JeeClass12() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState("JEE");

  const handleOpenModal = (course = "JEE") => {
    setModalCourse(course);
    setIsModalOpen(true);
  };

  const iitSelections = JEE_ACHIEVERS.filter((s) =>
    s.college.startsWith("IIT")
  );
  const nitIiitSelections = JEE_ACHIEVERS.filter(
    (s) => s.college.startsWith("NIT") || s.college.startsWith("IIIT")
  );

  return (
    <>
      <Navbar />

      <main id="main-content" className="bg-white">
        {/* 1. Hero Section */}
        <ProgramHero
          eyebrow="Saketpuri, Patna · Classroom Programs for JEE Main & Advanced"
          headingLine1="JEE Coaching in Patna:"
          headingLine2="Class 11, 12 & Dropper"
          rotatingKeywords={[
            "Class 11, 12 & Dropper",
            "Main & Advanced Batches",
            "Daily 1-on-1 Doubt Desk",
            "TE-MAT Up to 100% Scholarship",
          ]}
          subtitle="Team Excellent Career Institute offers classroom JEE coaching in Patna for JEE Main and JEE Advanced, with programs for Class 11, Class 12 and dropper students. Our approach combines concept-based teaching, batches averaging 40 students, weekly tests with performance analysis, and a daily 1-on-1 doubt desk."
          accent="plum"
          defaultSlide="jee"
          primaryCtaLabel="Enroll Now"
          secondaryCtaLabel="Book a Free Demo"
          enrollCourse="JEE"
        />

        <InPageJumpLinks
          items={[
            { label: "At a Glance", href: "#at-a-glance" },
            { label: "JEE Programs", href: "#programs" },
            { label: "Main & Advanced", href: "#main-advanced" },
            { label: "Verified Results", href: "#results" },
            { label: "Fees & Admission", href: "#fees-admission" },
            { label: "Enquiry Form", href: "#enquiry-form" },
            { label: "FAQs", href: "#faqs" },
          ]}
        />

        {/* 2. JEE Coaching at a Glance */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                  Overview
                </span>
                <h2 id="at-a-glance" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                  JEE coaching at Team Excellent at a glance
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

        {/* 3. Why Choose Team Excellent + Our JEE Programs */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
          <div className="max-w-6xl mx-auto space-y-14">
            <div>
              <div className="max-w-3xl mb-8">
                <h2 className="text-3xl font-bold text-[#1E1B4B] tracking-tight">
                  Why choose Team Excellent for JEE coaching in Patna
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 mt-2">
                  Verifiable classroom structure rather than vague claims. Compare
                  institutes on our{" "}
                  <Link
                    href="/best-jee-coaching-in-patna"
                    className="font-semibold text-[#522871] underline underline-offset-2"
                  >
                    best JEE coaching in Patna
                  </Link>{" "}
                  guide.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: "Concept-based learning",
                    desc: "Students learn how and why a formula works before moving to advanced problems.",
                  },
                  {
                    title: "Small-batch learning",
                    desc: "About 40 students per batch for classroom interaction and direct faculty access.",
                  },
                  {
                    title: "Weekly CBT & OMR tests",
                    desc: "Chapter, part and full-syllabus tests in JEE Main and Advanced patterns.",
                  },
                  {
                    title: "Daily doubt desk",
                    desc: "Dedicated 1-on-1 faculty doubt-clearing support alongside board alignment.",
                  },
                ].map((pt) => (
                  <div
                    key={pt.title}
                    className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-5"
                  >
                    <h3 className="font-bold text-sm text-[#1E1B4B] mb-1.5">
                      {pt.title}
                    </h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 id="programs" className="text-3xl font-bold text-[#1E1B4B] mb-6 tracking-tight scroll-mt-24">
                Our JEE programs in Patna
              </h2>
              <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                      <th className="py-3.5 px-5">Program</th>
                      <th className="py-3.5 px-5">Who it is for</th>
                      <th className="py-3.5 px-5">Focus</th>
                      <th className="py-3.5 px-5">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                    {JEE_PROGRAMS.map((row) => (
                      <tr key={row.program} className="hover:bg-zinc-50/60">
                        <td className="py-4 px-5 font-semibold text-[#1E1B4B]">
                          {row.program}
                        </td>
                        <td className="py-4 px-5">{row.whoFor}</td>
                        <td className="py-4 px-5">{row.focus}</td>
                        <td className="py-4 px-5">
                          <Link
                            href={row.href}
                            className="font-semibold text-[#522871] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                          >
                            Explore <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Two Stages, Exam Dates & Syllabus Coverage */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6">
                <h2 id="main-advanced" className="text-2xl font-bold text-[#1E1B4B] mb-4 scroll-mt-24">
                  JEE Main &amp; JEE Advanced: two stages
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-700">
                  <div className="p-4 rounded-xl bg-[#F8F8FA] border border-zinc-200">
                    <div className="font-bold text-[#522871] mb-1">
                      JEE Main
                    </div>
                    <p className="leading-relaxed mb-3">
                      Speed and accuracy drills, NCERT mastery, PYQs, and NTA
                      CBT-portal mock tests for NITs, IIITs, and qualifying for
                      Advanced.
                    </p>
                    <Link
                      href="/jee-main-coaching-in-patna"
                      className="text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
                    >
                      JEE Main coaching in Patna{" "}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8F8FA] border border-zinc-200">
                    <div className="font-bold text-[#522871] mb-1">
                      JEE Advanced
                    </div>
                    <p className="leading-relaxed mb-3">
                      Deep conceptual application, multi-concept problems,
                      integer/matrix formats, and double-paper simulations for
                      IIT admission.
                    </p>
                    <Link
                      href="/jee-advanced-coaching-in-patna"
                      className="text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
                    >
                      JEE Advanced coaching in Patna{" "}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#1E1B4B] mb-3">
                    Key exam facts (2027)
                  </h2>
                  <ul className="space-y-2.5 text-sm text-zinc-700">
                    <li>
                      <strong className="text-[#1E1B4B]">JEE Main 2027:</strong>{" "}
                      Conducted by NTA in CBT mode; check the official NTA
                      bulletin for session dates.
                    </li>
                    <li>
                      <strong className="text-[#1E1B4B]">
                        JEE Advanced 2027:
                      </strong>{" "}
                      IIT Delhi’s press release announces Sunday, May 23, 2027.
                    </li>
                    <li>
                      <strong className="text-[#1E1B4B]">Eligibility:</strong>{" "}
                      Top 2,50,000 JEE Main qualifiers are eligible for JEE
                      Advanced.
                    </li>
                  </ul>
                </div>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#522871]">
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
                    jeeadv.ac.in <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Subject Coverage + Brief Study Material Note */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SUBJECT_COVERAGE.map((item) => (
                <div
                  key={item.subject}
                  className="bg-white border border-zinc-200 rounded-xl p-6"
                >
                  <h3 className="font-bold text-lg text-[#1E1B4B] mb-2">
                    {item.subject}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {item.topics}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <h3 className="font-bold text-lg text-[#1E1B4B] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#522871]" />
                  <span>Study Material &amp; Test Series (Included)</span>
                </h3>
                <p className="text-sm text-zinc-700 mt-1">
                  Every classroom student receives in-house notes, graded practice
                  sheets (Level 1 to Level 3), DPPs, PYQ workbooks, full-length
                  CBT mocks, and a formula revision kit.
                </p>
              </div>
              <Link
                href="/study-material"
                className="px-4 py-2.5 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 w-fit"
              >
                <span>Study Material Center</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Separated Verified JEE Results */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                  Verified Classroom Selections
                </span>
                <h2 id="results" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                  Our JEE results: IIT &amp; NIT/IIIT selections
                </h2>
              </div>
              <Link
                href="/result/jee"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white text-xs font-semibold w-fit"
              >
                View All Results <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1E1B4B] mb-4">
                IIT Selections (JEE Advanced)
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
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1E1B4B] mb-4">
                NIT &amp; IIIT Selections (JEE Main)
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
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Who Should Join + Fees & Admission Process */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-bold text-[#1E1B4B]">
                Who should join JEE coaching at Team Excellent?
              </h2>
              <ul className="space-y-2 text-sm text-zinc-700">
                {[
                  "Class 11 students starting JEE Main & Advanced preparation early",
                  "Class 12 students balancing boards with JEE preparation",
                  "Dropper candidates preparing for a focused repeater attempt",
                  "Students who want offline classroom structure, weekly tests, and daily 1-on-1 doubt support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-zinc-600 pt-2 border-t border-zinc-200">
                Consider other options if you prefer a crowd batch of thousands
                of students or a 100% online self-paced course.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#522871] mb-2">
                  <Award className="w-4 h-4" />
                  <span>Fees &amp; TE-MAT Scholarship</span>
                </div>
                <h2 id="fees-admission" className="text-xl font-bold text-[#1E1B4B] mb-2 scroll-mt-24">
                  JEE coaching fees &amp; admission steps
                </h2>
                <p className="text-sm text-zinc-700 leading-relaxed mb-3">
                  Fees depend on the program duration and TE-MAT scholarship
                  performance (up to 100% waiver). All printed module books and
                  CBT mock tests are included.
                </p>
                <ol className="space-y-1 text-sm text-zinc-700 list-decimal pl-5">
                  <li>Submit enquiry or call +91 9942000371</li>
                  <li>Attend academic counselling &amp; free demo class</li>
                  <li>Appear in TE-MAT scholarship test</li>
                  <li>Complete registration &amp; receive batch schedule</li>
                </ol>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenModal("JEE")}
                  className="px-4 py-2 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white text-xs font-semibold"
                >
                  Inquire Fee Structure
                </button>
                <Link
                  href="/scholarship"
                  className="px-4 py-2 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-[#1E1B4B] text-xs font-semibold"
                >
                  TE-MAT Scholarship Details
                </Link>
              </div>
            </div>
          </div>
        </section>

        <TrustedSection />
        <Testimonials />

        {/* 7. Visit Us in Patna */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-b border-zinc-200 bg-[#F8F8FA]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                Saketpuri Campus
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B]">
                Visit us in Patna
              </h2>
              <p className="text-sm text-zinc-700 leading-relaxed">
                <strong className="text-[#1E1B4B]">
                  Team Excellent Career Institute
                </strong>
                <br />
                New Kunj Colony, Saketpuri, Near NMCH College, Bajar Samiti,
                Patna, Bihar 800016
              </p>
              <p className="text-sm text-zinc-700">
                <strong className="text-[#1E1B4B]">Phone:</strong>{" "}
                <a
                  href="tel:+919942000371"
                  className="text-[#522871] font-medium"
                >
                  +91 9942000371
                </a>
                ,{" "}
                <a
                  href="tel:+919942000372"
                  className="text-[#522871] font-medium"
                >
                  +91 9942000372
                </a>
                <br />
                <strong className="text-[#1E1B4B]">Timings:</strong> Mon–Sat,
                8:00 AM–8:00 PM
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

        {/* 8. FAQs */}
        <InlineEnquirySection defaultCourse="Class 12 Studying (for Engineering)" />
        <FAQSection faqs={JEE_COACHING_FAQS} title="Frequently asked questions" />

        {/* 9. Start Your JEE Preparation CTA */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F8FA] border-t border-zinc-200">
          <div className="max-w-5xl mx-auto bg-[#522871] rounded-2xl p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold mb-2">
                Start your JEE preparation in Patna
              </h2>
              <p className="text-purple-100 text-sm leading-relaxed">
                A strong JEE strategy combines concept understanding, consistent
                practice, regular testing and continuous improvement. Choose the
                program that matches your class and target.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenModal("JEE")}
                className="px-6 py-3 rounded-lg bg-white hover:bg-purple-50 text-[#522871] font-semibold text-sm transition-colors inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Enquire Now</span>
              </button>
              <Link
                href="/admission"
                className="px-5 py-3 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-sm transition-colors"
              >
                Admission Guide
              </Link>
            </div>
          </div>
        </section>

        <ExploreLinks />
      </main>

      <Footer />

      <EnrollmentForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialCourse={modalCourse}
      />
    </>
  );
}

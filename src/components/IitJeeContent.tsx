"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Calendar,
  PhoneCall,
  CheckCircle2,
  MessageCircle,
  Compass,
} from "lucide-react";
import FAQSection from "./FAQSection";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";

const EnrollmentForm = dynamic(() => import("@/components/EnrollmentForm"), {
  ssr: false,
});

const AT_A_GLANCE = [
  {
    detail: "Goal",
    info: "IIT admission via JEE Main and JEE Advanced (also prepares for NITs/IIITs)",
  },
  {
    detail: "Programs",
    info: "Class 11 (2-year), Class 12 (1-year), Dropper (1-year), Foundation (Class 6–10)",
  },
  {
    detail: "Faculty",
    info: "IITian & NIT mentors led by Albert Newwel (M.Tech, IIT-BHU · 12+ years teaching)",
  },
  {
    detail: "Tests",
    info: "Weekly, in JEE Main (CBT) and JEE Advanced patterns",
  },
  {
    detail: "Scholarship",
    info: "Up to 100% tuition waiver via TE-MAT (free registration)",
  },
  {
    detail: "Address",
    info: "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar 800016",
  },
  { detail: "Free demo class", info: "Yes" },
];

const FOUR_STEP_PATH = [
  {
    num: "01",
    title: "Prepare the Class 11–12 PCM syllabus",
    desc: "Build core command over Physics, Chemistry, and Mathematics. Most of the IIT-JEE syllabus is drawn directly from these two years.",
  },
  {
    num: "02",
    title: "Qualify through JEE Main",
    desc: "The National Testing Agency (NTA) conducts JEE Main as a computer-based test. Only top JEE Main qualifiers become eligible to appear for JEE Advanced.",
  },
  {
    num: "03",
    title: "Appear in JEE Advanced",
    desc: "Held by one of the IITs on a rotating basis, JEE Advanced is the entrance exam for IIT admission and tests multi-concept problem solving rather than formula recall.",
  },
  {
    num: "04",
    title: "Join JoSAA counselling",
    desc: "Seats across IITs (including IIT Patna at Bihta), NITs, and IIITs are allotted through JoSAA based on rank, category, and choice order.",
  },
];

const MAIN_VS_ADVANCED_ROWS = [
  {
    aspect: "Purpose",
    main: "NITs, IIITs, CFTIs, and the qualifying gateway to JEE Advanced",
    advanced: "Direct admission to IITs",
  },
  {
    aspect: "Style",
    main: "Computer-based, largely direct application",
    advanced: "Multi-concept, analytical problems",
  },
  {
    aspect: "What it rewards",
    main: "Speed, accuracy, strong fundamentals",
    advanced: "Depth, reasoning, handling unfamiliar problems",
  },
  {
    aspect: "How to prepare",
    main: "NCERT mastery, PYQs, timed CBT practice",
    advanced: "Layered problem sets, Advanced-pattern tests, error analysis",
  },
];

const TIMELINE_ROWS = [
  {
    stage: "Class 9–10",
    focus: "Foundation in Maths and Science, logical reasoning",
  },
  {
    stage: "Class 11, first half",
    focus: "Core concepts, NCERT mastery, chapter tests",
  },
  {
    stage: "Class 11, second half",
    focus: "JEE Main-level practice, early Advanced exposure",
  },
  {
    stage: "Class 12, first half",
    focus: "Remaining syllabus, board alignment, mixed-topic tests",
  },
  {
    stage: "Class 12, second half",
    focus: "Revision cycles, full-syllabus mocks (Main and Advanced patterns)",
  },
  {
    stage: "After results",
    focus: "JEE Advanced, then JoSAA counselling",
  },
  {
    stage: "Dropper year",
    focus: "Diagnostic review, concept repair, daily practice, mock tests",
  },
];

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
      "Classroom fees depend on the program duration and scholarship eligibility. Request a written fee breakdown from our Patna admissions desk at +91 9942000371, with merit-based scholarships of up to 100% of tuition available through TE-MAT.",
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
      "Yes. TE-MAT (Team Excellent Mentorship & Admission Test) offers fee waivers of up to 100% on tuition based on merit. Contact us on +91 9942000371 for upcoming test dates.",
  },
  {
    question: "Can I attend a demo class before joining?",
    answer:
      "Yes. You can attend a free demo class, meet the mentors and ask about fees and batches before you decide.",
  },
];

export default function IitJeeContent() {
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
        headingLine1="IIT JEE Coaching in Patna:"
        headingLine2="Your Roadmap to an IIT Seat"
        rotatingKeywords={[
          "Your Roadmap to an IIT Seat",
          "Main + Advanced in Patna",
          "2-Year Class 11 Program",
          "IITian Mentors & Weekly Tests",
        ]}
        subtitle="Getting into an IIT takes two steps: qualifying through JEE Main, then ranking well in JEE Advanced. Team Excellent Career Institute offers IIT JEE coaching in Patna that prepares students for both, with IITian mentors, weekly tests in Main and Advanced patterns, daily doubt support and personal mentoring."
        accent="plum"
        defaultSlide="jee"
        primaryCtaLabel="Book a Free Demo Class"
        secondaryCtaLabel="Request Fee & Batch Info"
        enrollCourse="JEE"
      />

      <InPageJumpLinks
        items={[
          { label: "At a Glance", href: "#at-a-glance" },
          { label: "IIT 4-Step Path", href: "#iit-roadmap" },
          { label: "Main vs Advanced", href: "#main-vs-advanced" },
          { label: "IIT Programs", href: "#programs" },
          { label: "Timeline", href: "#timeline" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />

      {/* 2. IIT JEE Coaching at a Glance */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                Program Summary
              </span>
              <h2 id="at-a-glance" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                IIT JEE coaching at Team Excellent at a glance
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

      {/* 3. How Do You Get Into an IIT? The 4-Step Path */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Admission Roadmap
            </span>
            <h2 id="iit-roadmap" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
              How do you get into an IIT? The 4-step path
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 mt-3 leading-relaxed">
              Many students and parents know the goal but not the route. You
              cannot prepare for Advanced alone—a student must first clear JEE
              Main, so our IIT programs train for both exams together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOUR_STEP_PATH.map((step) => (
              <div
                key={step.num}
                className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6"
              >
                <span className="text-xs font-bold text-[#522871] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-bold text-base text-[#1E1B4B] mt-2 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#522871]">
            <span className="text-zinc-700 font-medium">Official portals:</span>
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
      </section>

      {/* 4. What Makes IIT-Level Preparation Different */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-8">
            <h2 id="main-vs-advanced" className="text-3xl font-bold text-[#1E1B4B] tracking-tight scroll-mt-24">
              What makes IIT-level preparation different
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 mt-2 leading-relaxed">
              Students who prepare only for Main often struggle in Advanced,
              while those who focus only on Advanced can lose marks in Main to
              speed and carelessness. Our curriculum trains both skill sets.
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                  <th className="py-4 px-5 w-1/5">Dimension</th>
                  <th className="py-4 px-5 w-2/5 text-[#522871]">JEE Main</th>
                  <th className="py-4 px-5 w-2/5 text-[#b72e2f]">
                    JEE Advanced
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                {MAIN_VS_ADVANCED_ROWS.map((row) => (
                  <tr key={row.aspect}>
                    <td className="py-4 px-5 font-semibold text-[#1E1B4B]">
                      {row.aspect}
                    </td>
                    <td className="py-4 px-5">{row.main}</td>
                    <td className="py-4 px-5">{row.advanced}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Verified JEE Results (Engineering Only) */}
      <StudentShowcaseSection
        variant="split-spotlight"
        category="jee"
        title="IIT-JEE selections from Team Excellent Patna"
        subtitle="Students from our Patna batches who qualified for IITs, IIITs, and NITs."
      />

      {/* 6. Our IIT JEE Programs + Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                  Batches &amp; Entry Points
                </span>
                <h2 id="programs" className="text-3xl font-bold text-[#1E1B4B] mt-1 scroll-mt-24">
                  Our IIT JEE programs in Patna
                </h2>
              </div>
              <Link
                href="/best-jee-coaching-in-patna"
                className="text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
              >
                Compare all JEE coaching options in Patna
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#1E1B4B] mb-2">
                    IIT-JEE Complete Program (Class 11 · 2-Year)
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    Covers the full Class 11 and 12 syllabus with Main and
                    Advanced preparation built in from month one, leaving time
                    for multiple revisions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenModal("JEE")}
                  className="mt-5 text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1 w-fit"
                >
                  Request batch schedule <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#1E1B4B] mb-2">
                    JEE Class 12 Program (1-Year)
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    Integrated preparation for board exams and JEE Main &amp;
                    Advanced, planned around board dates and revision cycles.
                  </p>
                </div>
                <Link
                  href="/jee-coaching-in-patna"
                  className="mt-5 text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1 w-fit"
                >
                  Explore Class 12 JEE <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#1E1B4B] mb-2">
                    JEE Droppers Batch (1-Year)
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    Begins with diagnostic review, then concept repair, daily
                    practice, CBT mocks, and individual mentoring for repeaters.
                  </p>
                </div>
                <Link
                  href="/jee-dropper-coaching-in-patna"
                  className="mt-5 text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1 w-fit"
                >
                  Explore Dropper Batch <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#1E1B4B] mb-2">
                    JEE Main &amp; JEE Advanced Tracks
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    Targeted speed-accuracy drills for NTA CBT alongside
                    multi-concept analytical problem sets for IIT admission.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[#522871]">
                  <Link
                    href="/jee-main-coaching-in-patna"
                    className="hover:underline inline-flex items-center gap-1"
                  >
                    JEE Main <ArrowRight className="w-3 h-3" />
                  </Link>
                  <Link
                    href="/jee-advanced-coaching-in-patna"
                    className="text-[#b72e2f] hover:underline inline-flex items-center gap-1"
                  >
                    JEE Advanced <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-[#1E1B4B] mb-2">
                    Foundation Courses (Classes 6–10)
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    Early concept building in Mathematics and Science before the
                    2-year IIT-JEE programme begins.
                  </p>
                </div>
                <Link
                  href="/class-6-to-10"
                  className="mt-5 text-xs font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1 w-fit"
                >
                  Explore Foundation <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="bg-[#522871] text-white rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <Compass className="w-6 h-6 text-purple-200 mb-2" />
                  <h3 className="font-bold text-lg mb-2">
                    Study in Bihar, Aim for an IIT
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
                    With IIT Patna at Bihta in your home state, preparing from
                    Patna lowers living costs and preserves family support.
                  </p>
                </div>
                <Link
                  href="/scholarship"
                  className="mt-5 text-xs font-semibold text-white underline underline-offset-4 w-fit"
                >
                  Check TE-MAT Scholarship
                </Link>
              </div>
            </div>
          </div>

          {/* Your IIT preparation timeline */}
          <div>
            <h2 id="timeline" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-5 scroll-mt-24">
              Your IIT preparation timeline
            </h2>
            <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                    <th className="py-3.5 px-5 w-1/3">Stage</th>
                    <th className="py-3.5 px-5">Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                  {TIMELINE_ROWS.map((row) => (
                    <tr key={row.stage}>
                      <td className="py-3.5 px-5 font-semibold text-[#1E1B4B]">
                        {row.stage}
                      </td>
                      <td className="py-3.5 px-5">{row.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How We Teach + Fit Check */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B]">
              How we teach for IIT admission
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-700">
              {[
                {
                  label: "Concept first:",
                  text: "Each chapter starts with the idea behind the formula.",
                },
                {
                  label: "Three levels of practice:",
                  text: "NCERT, JEE Main, and JEE Advanced.",
                },
                {
                  label: "Test-and-fix cycle:",
                  text: "Weekly test → mistake analysis → targeted practice → retest.",
                },
                {
                  label: "Timed practice:",
                  text: "CBT-style tests build speed for Main; long-form problem tests build stamina for Advanced.",
                },
                {
                  label: "Mentoring:",
                  text: "Faculty track each student's attendance, test trends, and study habits.",
                },
              ].map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2.5 bg-[#F8F8FA] border border-zinc-200 rounded-xl p-4"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#1E1B4B]">{item.label}</strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#F8F8FA] border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#1E1B4B] mb-3">
                Who is this IIT JEE program right for?
              </h2>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-2">
                A good fit if you:
              </p>
              <ul className="space-y-2 text-sm text-zinc-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>
                    Are aiming for an IIT and want preparation for both Main and
                    Advanced
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Prefer classroom learning with personal attention</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Want a structured plan and regular feedback</span>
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
      </section>

      {/* 8. Where to Find Us in Patna */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Saketpuri Campus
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

      {/* 9. FAQs */}
      <InlineEnquirySection defaultCourse="Class 11 Studying (for Engineering)" />
      <FAQSection faqs={IIT_JEE_FAQS} title="Frequently asked questions" />

      {/* 10. Ready to Start Your IIT Journey CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F8FA] border-t border-zinc-200">
        <div className="max-w-5xl mx-auto bg-[#522871] rounded-2xl p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold mb-2">
              Ready to start your IIT journey?
            </h2>
            <p className="text-purple-100 text-sm leading-relaxed">
              Book a free demo class at Team Excellent. See the classroom, meet
              the mentors and get a clear plan for your target.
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

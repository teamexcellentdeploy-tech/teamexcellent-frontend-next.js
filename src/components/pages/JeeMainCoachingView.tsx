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
  Monitor,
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
import StudentShowcaseSection from "@/components/StudentShowcaseSection";

const EnrollmentForm = dynamic(() => import("@/components/EnrollmentForm"), {
  ssr: false,
});

const AT_A_GLANCE = [
  {
    detail: "Exam focus",
    info: "JEE Main (NTA, computer-based test)",
  },
  {
    detail: "Goal",
    info: "NITs, IIITs and other CFTIs; qualification for JEE Advanced",
  },
  {
    detail: "Programs",
    info: "Class 11 (2-year), Class 12 (1-year), Dropper (1-year), CBT Mock Test Series",
  },
  {
    detail: "Faculty",
    info: "IITian & NIT mentors led by Albert Newwel (M.Tech, IIT-BHU · 12+ yrs)",
  },
  {
    detail: "Tests",
    info: "Weekly CBT-pattern tests and full-syllabus mocks",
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

const EXAM_OVERVIEW = [
  { item: "Conducted by", details: "National Testing Agency (NTA)" },
  { item: "Mode", details: "Computer-based test (CBT)" },
  {
    item: "Papers",
    details: "Paper 1 (B.E./B.Tech), plus separate papers for B.Arch and B.Planning",
  },
  {
    item: "Subjects (Paper 1)",
    details: "Physics, Chemistry, Mathematics",
  },
  {
    item: "Question types",
    details: "Multiple-choice (MCQs) and numerical-value questions",
  },
  {
    item: "Result",
    details: "NTA score / percentile used for All India Rank & JoSAA counselling",
  },
];

const FIVE_SKILLS = [
  {
    title: "Complete syllabus mastery",
    desc: "Most questions come from the Class 11–12 syllabus, with NCERT as the base, especially in Chemistry.",
  },
  {
    title: "Speed",
    desc: "Time is tight across three subjects, so practice is timed from the start.",
  },
  {
    title: "Accuracy",
    desc: "Negative marking punishes guessing. Students learn when to attempt and when to skip.",
  },
  {
    title: "Question selection",
    desc: "Knowing which questions to solve first, in which order, and when to move on.",
  },
  {
    title: "CBT comfort",
    desc: "A computer-based test feels different from paper. Students practise on screen with rough-work discipline and navigation.",
  },
];

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Syllabus mastery, chapter by chapter",
    desc: "Each chapter starts with the concept, then moves through NCERT-level, JEE Main-level and mixed practice. Weak chapters are flagged early and revisited.",
  },
  {
    num: "02",
    title: "PYQ practice",
    desc: "Previous-year questions show the exam's real style. Students solve chapter-wise PYQs after each topic and full-paper PYQs in the final months.",
  },
  {
    num: "03",
    title: "Speed-accuracy drills",
    desc: "Short timed sets build the habit of solving at pace. Students track their time per question and accuracy rate week by week.",
  },
  {
    num: "04",
    title: "CBT-pattern mock tests",
    desc: "Full-length mocks follow the real NTA screen format and timing, paired with a breakdown of concept gaps, calculation slips, time pressure, and question selection.",
  },
  {
    num: "05",
    title: "Doubt clearing and revision",
    desc: "Daily in-person doubt desks after classroom hours, alongside planned full-syllabus revision cycles before each exam session.",
  },
  {
    num: "06",
    title: "Mentoring & parent updates",
    desc: "A faculty mentor tracks test trends and study habits, with scores accessible in the Student Portal and regular parent reviews.",
  },
];

const PREP_PLAN = [
  {
    stage: "Months 1–12 (Class 11)",
    focus: "Core concepts, NCERT mastery, chapter tests",
  },
  {
    stage: "Months 13–20 (Class 12, first half)",
    focus: "Remaining syllabus, mixed-topic practice, PYQs",
  },
  {
    stage: "Months 21–24",
    focus: "Revision cycles, full-length CBT mocks, error analysis",
  },
  {
    stage: "Final month",
    focus: "Light revision, formula sheets, exam strategy, rest",
  },
];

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
      "Classroom fees depend on the programme duration and scholarship eligibility. At Team Excellent, request a written fee breakdown from our Patna admissions desk at +91 9942000371, with merit-based scholarships of up to 100% of tuition available through TE-MAT.",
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

export default function JeeMainCoaching() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState("JEE Main");

  const handleOpenModal = (course = "JEE Main") => {
    setModalCourse(course);
    setIsModalOpen(true);
  };

  return (
    <>
      <Navbar />

      <main id="main-content" className="bg-white">
        {/* 1. Hero Section */}
        <ProgramHero
          eyebrow="By Albert Newwel (M.Tech, IIT-BHU · 12+ Yrs) · Saketpuri, Patna"
          headingLine1="JEE Main Coaching in Patna:"
          headingLine2="Prepare for the NTA CBT Pattern"
          rotatingKeywords={[
            "Prepare for the NTA CBT Pattern",
            "CBT Mock Tests & PYQs Patna",
            "Speed & Accuracy Training",
            "NIT & IIIT Admission Prep",
          ]}
          subtitle="JEE Main is a computer-based test conducted by the National Testing Agency (NTA) for admission to NITs, IIITs and CFTIs, and qualification for JEE Advanced. Team Excellent Career Institute trains students in syllabus mastery, PYQ practice and speed-accuracy drills with CBT-pattern mock tests and IITian mentors."
          accent="plum"
          defaultSlide="jee"
          primaryCtaLabel="Book a Free Demo Class"
          secondaryCtaLabel="Request Fee & Batch Info"
          enrollCourse="JEE Main"
        />

        <InPageJumpLinks
          items={[
            { label: "At a Glance", href: "#at-a-glance" },
            { label: "Exam Pattern", href: "#exam-overview" },
            { label: "Scoring Skills", href: "#scoring-skills" },
            { label: "How It Works", href: "#how-it-works" },
            { label: "JEE Main Programs", href: "#programs" },
            { label: "Enquiry Form", href: "#enquiry-form" },
            { label: "FAQs", href: "#faqs" },
          ]}
        />

        {/* 2. JEE Main Coaching at a Glance */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                  Program Summary
                </span>
                <h2 id="at-a-glance" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                  JEE Main coaching at Team Excellent at a glance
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

        {/* 3. JEE Main Exam Overview */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                  NTA Format
                </span>
                <h2 id="exam-overview" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                  JEE Main exam overview
                </h2>
                <p className="text-sm text-zinc-700 mt-2">
                  Verify exact question counts, marking rules, and session dates
                  against the current NTA information bulletin.
                </p>
              </div>
              <a
                href="https://jeemain.nta.nic.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#522871] hover:underline w-fit"
              >
                Official NTA JEE Main Site
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 overflow-x-auto bg-white rounded-2xl border border-zinc-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-700">
                      <th className="py-3.5 px-5 w-1/3">Item</th>
                      <th className="py-3.5 px-5">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                    {EXAM_OVERVIEW.map((row) => (
                      <tr key={row.item}>
                        <td className="py-3.5 px-5 font-semibold text-[#1E1B4B]">
                          {row.item}
                        </td>
                        <td className="py-3.5 px-5">{row.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-5 bg-[#F8F8FA] border border-zinc-200 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-lg text-[#1E1B4B]">
                  What the JEE Main result is used for
                </h3>
                <ul className="space-y-3 text-sm text-zinc-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      Admission to NITs, IIITs and centrally funded technical
                      institutes through JoSAA counselling
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      Eligibility to appear in JEE Advanced for IIT admission
                      (top qualifiers per NTA notice)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      Accepted by several state engineering colleges and
                      private universities across India
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. What It Takes to Score Well + How Our Coaching Works */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-[#F8F8FA]">
          <div className="max-w-6xl mx-auto space-y-14">
            <div>
              <div className="max-w-3xl mb-8">
                <h2 id="scoring-skills" className="text-3xl font-bold text-[#1E1B4B] tracking-tight scroll-mt-24">
                  What it takes to score well in JEE Main
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 mt-2 leading-relaxed">
                  JEE Main is less about solving the hardest problems and more
                  about solving the right problems quickly and accurately.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {FIVE_SKILLS.map((skill) => (
                  <div
                    key={skill.title}
                    className="bg-white border border-zinc-200 rounded-xl p-5"
                  >
                    <h3 className="font-bold text-sm text-[#1E1B4B] mb-1.5">
                      {skill.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="max-w-2xl mb-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                  Training Cycle
                </span>
                <h2 id="how-it-works" className="text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                  How our JEE Main coaching works
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {HOW_IT_WORKS.map((step) => (
                  <div
                    key={step.num}
                    className="bg-white border border-zinc-200 rounded-xl p-6"
                  >
                    <span className="text-xs font-bold text-[#522871] tabular-nums">
                      {step.num}
                    </span>
                    <h3 className="font-bold text-base text-[#1E1B4B] mt-1.5 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Our JEE Main Programs + Sample Prep Plan */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
          <div className="max-w-6xl mx-auto space-y-12">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 id="programs" className="text-3xl font-bold text-[#1E1B4B] tracking-tight scroll-mt-24">
                    Our JEE Main programs in Patna
                  </h2>
                  <p className="text-sm text-zinc-700 mt-2">
                    Explore our{" "}
                    <Link
                      href="/best-jee-coaching-in-patna"
                      className="font-semibold text-[#522871] underline underline-offset-2"
                    >
                      best JEE coaching in Patna
                    </Link>{" "}
                    guide or{" "}
                    <Link
                      href="/iit-jee-coaching-in-patna"
                      className="font-semibold text-[#522871] underline underline-offset-2"
                    >
                      IIT JEE coaching in Patna
                    </Link>{" "}
                    roadmap.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-[#1E1B4B] mb-2">
                      IIT-JEE Complete Program (Class 11 · 2-Yr)
                    </h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      Main and Advanced preparation together over two years for
                      Class 11 students.
                    </p>
                  </div>
                  <Link
                    href="/iit-jee-coaching-in-patna"
                    className="mt-4 text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-[#1E1B4B] mb-2">
                      JEE Class 12 Program (1-Yr)
                    </h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      Integrated board and JEE Main preparation planned around
                      Class 12 board dates.
                    </p>
                  </div>
                  <Link
                    href="/jee-coaching-in-patna"
                    className="mt-4 text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-[#1E1B4B] mb-2">
                      JEE Droppers Batch (1-Yr)
                    </h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      Diagnostic review, concept repair, daily practice, and
                      full mocks for repeaters.
                    </p>
                  </div>
                  <Link
                    href="/jee-dropper-coaching-in-patna"
                    className="mt-4 text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <Monitor className="w-5 h-5 text-[#522871] mb-2" />
                    <h3 className="font-bold text-base text-[#1E1B4B] mb-2">
                      NTA CBT Mock Test Series
                    </h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      Full-length computer-based mock tests with error analysis
                      and score reports.
                    </p>
                  </div>
                  <Link
                    href="/test-series"
                    className="mt-4 text-xs font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
                  >
                    Explore Test Series <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Prep Plan Table + NIT/IIIT Guide */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 overflow-x-auto bg-white rounded-2xl border border-zinc-200">
                <div className="px-5 py-4 border-b border-zinc-200 bg-zinc-50">
                  <h3 className="font-bold text-base text-[#1E1B4B]">
                    JEE Main preparation plan
                  </h3>
                </div>
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-zinc-200 text-sm text-zinc-700">
                    {PREP_PLAN.map((row) => (
                      <tr key={row.stage}>
                        <td className="py-3.5 px-5 font-semibold text-[#1E1B4B] w-2/5">
                          {row.stage}
                        </td>
                        <td className="py-3.5 px-5">{row.focus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-6 bg-[#F8F8FA] border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xl text-[#1E1B4B] mb-3">
                    NITs and IIITs: what your JEE Main result can lead to
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed mb-3">
                    A JEE Main score opens admission to NITs, IIITs and other
                    centrally funded institutes through JoSAA counselling based
                    on rank, category, home-state quota and choice order.
                  </p>
                  <ul className="space-y-2 text-sm text-zinc-700">
                    <li>
                      <strong className="text-[#1E1B4B]">
                        Home-state quota:
                      </strong>{" "}
                      For Bihar students, NIT Patna offers home-state seat
                      allocation alongside all-India quotas under JoSAA rules.
                    </li>
                    <li>
                      <strong className="text-[#1E1B4B]">
                        Branch vs college:
                      </strong>{" "}
                      Mentors help students build realistic choice lists using
                      official previous-year opening and closing ranks.
                    </li>
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-[#522871]">
                  <a
                    href="https://josaa.nic.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    JoSAA Counselling <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://jeemain.nta.nic.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    NTA JEE Main <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.nitp.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    NIT Patna <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. JEE Main Classroom Achievers */}
        <StudentShowcaseSection
          variant="avatar-wall"
          category="jee"
          title="JEE Main & NIT/IIIT Achievers"
          subtitle="Students from Team Excellent Career Institute who secured IIT, IIIT, and NIT admissions."
        />

        {/* 7. Mentor Tips & Who This Program Is Right For */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                By Albert Newwel (M.Tech, IIT-BHU)
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1 mb-5">
                JEE Main preparation tips from our mentors
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Master NCERT first, especially for Chemistry.",
                  "Solve PYQs by chapter first, then by full paper.",
                  "Time every practice set—speed is built, not hoped for.",
                  "Keep an error log grouped by cause and review it weekly.",
                  "Practise on screen in full-length CBT format regularly.",
                  "Don't guess blindly; learn which questions to skip under negative marking.",
                  "Revise in planned cycles rather than once at the end.",
                  "Protect sleep and steady study habits in the final weeks.",
                ].map((tip) => (
                  <div
                    key={tip}
                    className="flex items-start gap-2.5 bg-[#F8F8FA] border border-zinc-200 rounded-xl p-4 text-sm text-zinc-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F8F8FA] border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[#1E1B4B] mb-3">
                  Who is this JEE Main program right for?
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-2">
                  A good fit if you:
                </p>
                <ul className="space-y-2 text-sm text-zinc-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Are targeting NITs, IIITs, or qualifying for JEE Advanced
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Want regular CBT mock practice and mistake analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Prefer classroom learning with personal attention</span>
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

        {/* Trusted & Reviews */}
        <TrustedSection />
        <Testimonials />

        {/* 8. Campus Map & Address */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-b border-zinc-200 bg-[#F8F8FA]">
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
                  onClick={() => handleOpenModal("JEE Main")}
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
        <FAQSection faqs={JEE_MAIN_FAQS} title="Frequently asked questions" />

        {/* 10. Ready to Prepare for JEE Main CTA */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F8FA] border-t border-zinc-200">
          <div className="max-w-5xl mx-auto bg-[#522871] rounded-2xl p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold mb-2">
                Ready to prepare for JEE Main?
              </h2>
              <p className="text-purple-100 text-sm leading-relaxed">
                Book a free demo class at Team Excellent. See the classroom,
                meet the mentors and get a clear plan for your target.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenModal("JEE Main")}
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

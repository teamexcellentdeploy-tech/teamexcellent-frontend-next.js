"use client";

import React, { useState } from "react";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import Link from "next/link";
import {
  Layers,
  BookOpen,
  Target,
  Award,
  Brain,
  PenTool,
  Lightbulb,
} from "lucide-react";
import FAQSection from "@/components/FAQSection";
import StudyMaterialSection from "@/components/StudyMaterialSection";

function Class6to10Content() {
  const groups = [
    {
      id: 1,
      title: "Class 6",
      badge: "Foundation",
      color: "bg-green-600",
      icon: <Lightbulb className="w-8 h-8 text-white drop-shadow" />,
      link: "/class-6-in-patna",
      description:
        "Class 6 marks the beginning of concept-based learning. Focus is on strengthening fundamentals and building interest in Science & Mathematics.",
      highlights: [
        "Basic Algebra & Geometry",
        "Number System & Fractions",
        "Living Organisms & Environment",
        "Introduction to Physics & Chemistry",
      ],
    },
    {
      id: 2,
      title: "Class 7",
      badge: "Foundation Builder",
      color: "bg-blue-600",
      icon: <BookOpen className="w-8 h-8 text-white drop-shadow" />,
      link: "/class-7-in-patna",
      description:
        "Class 7 builds upon Class 6 knowledge with deeper concepts in Math and Science, while introducing logical reasoning.",
      highlights: [
        "Integers, Linear Equations, Perimeter & Area",
        "Heat, Motion & Forces",
        "Nutrition, Respiration & Reproduction in Plants/Animals",
        "Social Science & English Skill Development",
      ],
    },
    {
      id: 3,
      title: "Class 8",
      badge: "Pre-Foundation",
      color: "bg-yellow-600",
      icon: <Target className="w-8 h-8 text-white drop-shadow" />,
      link: "/class-8-in-patna",
      description:
        "Class 8 bridges the gap between middle school and high school. Students are prepared for advanced board concepts and Olympiads.",
      highlights: [
        "Algebraic Expressions, Mensuration, Data Handling",
        "Force & Pressure, Sound, Light",
        "Reproduction, Microorganisms, Metals & Non-Metals",
        "Reasoning and Aptitude Skills",
      ],
    },
    {
      id: 4,
      title: "Class 9",
      badge: "Board Foundation",
      color: "bg-indigo-600",
      icon: <BookOpen className="w-8 h-8 text-white drop-shadow" />,
      link: "/class-9-in-patna",
      description:
        "Class 9 is a stepping stone for board exams. Focus is on NCERT fundamentals, application-based learning, and problem-solving skills.",
      highlights: [
        "Algebra, Geometry, Mensuration, Statistics",
        "Mechanics, Sound, Motion & Laws of Motion",
        "Cell Biology, Tissues, Improvement in Food Resources",
        "Social Science & English for board prep",
      ],
    },
    {
      id: 5,
      title: "Class 10",
      badge: "Board Excellence",
      color: "bg-purple-700",
      icon: <Target className="w-8 h-8 text-white drop-shadow" />,
      link: "/class-10-in-patna",
      description:
        "Class 10 lays the foundation for future competitive exams. We prepare students for Boards + Olympiads with regular practice and assessments.",
      highlights: [
        "Trigonometry, Probability, Coordinate Geometry",
        "Electricity, Magnetic Effects, Light & Human Eye",
        "Genetics, Evolution, Environment",
        "Writing Skills & Social Science mastery",
      ],
    },
  ];

  const overview = [
    {
      title: "Board + Olympiad Prep",
      detail:
        "Strong NCERT coverage combined with Olympiad-style questions to sharpen analytical skills.",
      icon: <Brain className="w-6 h-6" />,
    },
    {
      title: "Concept Mastery",
      detail:
        "Emphasis on application-based learning, lab experiments, and visualization of concepts.",
      icon: <Layers className="w-6 h-6" />,
    },
    {
      title: "Exam Readiness",
      detail:
        "Frequent mock tests, board pattern question practice, and detailed feedback sessions.",
      icon: <Award className="w-6 h-6" />,
    },
    {
      title: "Future-Oriented Learning",
      detail:
        "Foundation for JEE/NEET starts here with exposure to problem-solving beyond textbooks.",
      icon: <PenTool className="w-6 h-6" />,
    },
    {
      title: "Admission Process & Guidance",
      detail: (
        <>
          Hassle-free admissions for junior foundation batches. Explore our <Link href="/admission" className="font-bold text-[#522871] hover:underline">Step-by-Step Admission Process</Link>.
        </>
      ),
      icon: <BookOpen className="w-6 h-6" />,
    },
  ];

  const faqs = [
    {
      question: "What is a foundation course for students?",
      answer: "A foundation course is an early preparation program designed for school students to strengthen basic concepts in Science and Mathematics, helping them excel in school exams while preparing them for future competitive entrance tests."
    },
    {
      question: "Who can join the Team Excellent foundation course?",
      answer: "School students aiming for academic excellence, NTSE, Olympiads, and early preparation for engineering or medical careers can join this program."
    },
    {
      question: "Which classes are eligible for foundation coaching?",
      answer: "We offer tailored foundation batches for students studying in Class 6, Class 7, Class 8, Class 9, and Class 10."
    },
    {
      question: "Does the foundation course prepare students for JEE and NEET?",
      answer: "Yes, our curriculum builds logical thinking and deep conceptual understanding in Physics, Chemistry, and Mathematics/Biology, laying a strong base for future IIT-JEE and NEET courses."
    },
    {
      question: "Which subjects are taught in the foundation program?",
      answer: "We systematically teach Physics, Chemistry, Mathematics, Biology, and Mental Ability (Logical Reasoning) aligned with school boards and competitive syllabus guidelines."
    },
    {
      question: "Does the course include regular tests?",
      answer: "Yes, we conduct bi-weekly chapter tests and cumulative monthly tests, followed by detailed performance analysis feedback shared during parent-teacher meetings."
    },
    {
      question: "Is study material provided?",
      answer: "Yes, every student receives specialized booklets, worksheets, Daily Practice Problems (DPPs), and Olympiad preparation modules curated by our expert educators."
    },
    {
      question: "Does Team Excellent provide doubt-solving sessions?",
      answer: "Yes, we offer daily doubt counters where school students can get one-on-one help from teachers to clarify homework and concept queries."
    },
    {
      question: "What is the foundation course fee?",
      answer: "Our foundation course fees are affordable. Scholarships up to 100% are available based on TE-MAT test scores. Contact our Patna campus for specific batch fee schedules."
    },
    {
      question: "How can students take admission?",
      answer: "Parents can visit our institute near NMCH College, Saketpuri, Patna, register online on our official website, or enroll their child via the TE-MAT scholarship exam."
    }
  ];

  return (
    <div className="w-full">
      {/* Subpage Hero Section */}
      <ProgramHero
        eyebrow="Pre-Foundation · Classes 6 to 10"
        headingLine1="Foundation Courses"
        headingLine2="Class 6–10 in Patna"
        subtitle="Build strong fundamentals in Science, Mathematics, and Mental Ability for school boards, NTSE, and junior science Olympiads."
        accent="blue"
        defaultSlide="jee"
        enrollCourse="School Foundation"
      />

      <InPageJumpLinks
        items={[
          { label: "Class 6–10 Tracks", href: "#foundation-tracks" },
          { label: "Course Overview", href: "#course-overview" },
          { label: "Why Team Excellent", href: "#why-foundation" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />

      {/* Main Content Area */}
      <section id="foundation-tracks" className="scroll-mt-24 w-full bg-[#F8F8FA] py-16 px-6" aria-label="Programs for Classes 6 to 10">

      {/* Class-wise Cards */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-2 gap-8 sm:gap-y-6">
        {groups.map((g) => (
          <div
            key={g.id}
            className="bg-white rounded-xl shadow-xs hover:shadow-xs transition p-8 flex flex-col h-full"
          >
            <div
              className={`w-14 h-14 flex items-center justify-center rounded-full ${g.color} mb-6`}
            >
              {g.icon}
            </div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-semibold text-gray-800">
                {g.title}
              </h2>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                {g.badge}
              </span>
            </div>
            <p className="text-gray-600 mb-4">{g.description}</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mt-auto">
              {g.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
              <Link href={g.link} className="inline-flex items-center gap-1.5 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm">
                Class Details →
              </Link>
              <Link href="/admission" className="inline-flex items-center gap-1.5 px-3 py-2 bg-purple-50 hover:bg-purple-100 text-[#522871] rounded-xl text-xs font-bold transition-all border border-purple-200">
                Admission Process →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Course Overview */}
      <div
        className="max-w-6xl mx-auto mt-16"
        aria-label="Course Overview Section"
      >
        <h2 id="course-overview" className="scroll-mt-24 text-3xl font-bold text-[#522871] mb-8 flex items-center gap-2">
          <Layers className="w-8 h-8 text-purple-600" /> Course Overview
        </h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
          {overview.map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xs transition h-full"
            >
              <div className="flex items-center gap-3 mb-2 text-[#522871]">
                <span>{item.icon}</span>
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Team Excellent */}
      <div
        className="max-w-4xl mx-auto mt-20 text-center bg-purple-50 p-10 rounded-xl shadow-inner border border-purple-100"
        aria-label="Why Choose Team Excellent"
      >
        <h2 id="why-foundation" className="scroll-mt-24 text-3xl font-bold text-[#522871] mb-6 flex items-center justify-center gap-2">
          <Award className="w-8 h-8 text-purple-600" /> Why Learn with Team Excellent?
        </h2>
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
          At Team Excellent, we focus on holistic growth. From Classes 6–10, our
          students receive strong academic support, Olympiad exposure, board
          preparation, and the foundation to tackle{" "}
          <Link href="/iit-jee-coaching-in-patna" className="font-semibold text-[#522871] hover:underline">
            IIT-JEE Preparation
          </Link>{" "}
          and{" "}
          <Link href="/neet-coaching-in-patna" className="font-semibold text-[#522871] hover:underline">
            NEET Medical Preparation
          </Link>{" "}
          in higher classes. To learn more about getting started, check our{" "}
          <Link href="/admission" className="font-semibold text-[#b72e2f] hover:underline">
            Admission Procedure
          </Link>, visit our{" "}
          <Link href="/student-portal" className="font-semibold text-[#522871] hover:underline">
            Student Portal
          </Link>, or read our latest updates on our{" "}
          <Link href="/blogs" className="font-semibold text-[#522871] hover:underline">
            Education Blog
          </Link>.
        </p>
      </div>
      <StudyMaterialSection type="foundation" title="Foundation Study Material (Classes 6–10)" />
      <InlineEnquirySection defaultCourse="Class 8" />
      <FAQSection faqs={faqs} />
    </section>
  </div>
  );
}

export default Class6to10Content;

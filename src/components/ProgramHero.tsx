"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import ProgramAnswerSummary from "./seo/ProgramAnswerSummary";
import { PROGRAM_ANSWER_SUMMARIES } from "@/lib/programAnswers";
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  GraduationCap,
  Stethoscope,
} from "lucide-react";
import ResultHeroCarousel from "./ResultHeroCarousel";
import RotatingText from "./RotatingText";

const EnrollmentForm = dynamic(() => import("./EnrollmentForm"), {
  ssr: false,
});

interface ProgramHeroProps {
  eyebrow?: string;
  headingLine1: string;
  headingLine2: string;
  rotatingKeywords?: string[];
  subtitle: string;
  accent?: "plum" | "crimson" | "blue";
  defaultSlide?: "jee" | "neet";
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  enrollCourse?: string;
}

export default function ProgramHero({
  eyebrow = "Patna Campus · Admissions Open 2026–27",
  headingLine1,
  headingLine2,
  rotatingKeywords,
  subtitle,
  accent = "plum",
  defaultSlide = "jee",
  primaryCtaLabel = "Enroll Now",
  secondaryCtaLabel = "Book Free Demo",
  enrollCourse = "",
}: ProgramHeroProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname() || "";
  const answerSummary = PROGRAM_ANSWER_SUMMARIES[pathname];

  const resolvedKeywords = React.useMemo(() => {
    if (rotatingKeywords && rotatingKeywords.length > 0) {
      return rotatingKeywords;
    }
    const lower = `${headingLine1} ${headingLine2}`.toLowerCase();
    let defaults: string[];
    if (lower.includes("neet") || lower.includes("medical")) {
      defaults = [
        headingLine2,
        "NEET-UG Coaching in Patna",
        "AIIMS & Govt. Medical Prep",
        "NCERT Mastery in Patna",
      ];
    } else if (lower.includes("jee") || lower.includes("iit")) {
      defaults = [
        headingLine2,
        "IIT-JEE Coaching in Patna",
        "JEE Main & Advanced Prep",
        "Top Engineering Ranks",
      ];
    } else if (lower.includes("class") || lower.includes("foundation")) {
      defaults = [
        headingLine2,
        "Foundation Coaching Patna",
        "Olympiad & NTSE Prep",
        "Strong Concept Building",
      ];
    } else {
      defaults = [
        headingLine2,
        "IIT-JEE & NEET-UG Patna",
        "Best Coaching in Patna",
        "Admissions Open 2026–27",
      ];
    }
    return Array.from(new Set(defaults));
  }, [headingLine1, headingLine2, rotatingKeywords]);

  const highlightHex =
    accent === "crimson"
      ? "#b72e2f"
      : accent === "blue"
      ? "#1D4ED8"
      : "#522871";

  const accentText =
    accent === "crimson"
      ? "text-[#b72e2f]"
      : accent === "blue"
      ? "text-[#1D4ED8]"
      : "text-[#522871]";

  const primaryBtn =
    accent === "crimson"
      ? "bg-[#b72e2f] hover:bg-[#962526]"
      : accent === "blue"
      ? "bg-[#1D4ED8] hover:bg-[#1E40AF]"
      : "bg-[#522871] hover:bg-[#3f1d58]";

  const quickLinks = [
    {
      title: "JEE Main",
      href: "/jee-main-coaching-in-patna",
      icon: <GraduationCap className="w-5 h-5 text-[#522871]" />,
      iconBg: "bg-purple-50 border-purple-100",
    },
    {
      title: "JEE Main + Adv.",
      href: "/iit-jee-coaching-in-patna",
      icon: <Atom className="w-5 h-5 text-[#522871]" />,
      iconBg: "bg-indigo-50 border-indigo-100",
    },
    {
      title: "NEET (UG)",
      href: "/neet-coaching-in-patna",
      icon: <Stethoscope className="w-5 h-5 text-[#b72e2f]" />,
      iconBg: "bg-rose-50 border-rose-100",
    },
    {
      title: "Scholarship Result",
      href: "/scholarship",
      icon: <Award className="w-5 h-5 text-[#1D4ED8]" />,
      iconBg: "bg-blue-50 border-blue-100",
    },
  ];

  return (
    <>
      <section className="w-full bg-gradient-to-br from-[#FFFDF7] via-[#FBF9FE] to-[#F2F5FC] pt-32 lg:pt-36 pb-10 border-b border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-5">
            <span className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700">
              <BookOpen className={`w-3.5 h-3.5 ${accentText}`} />
              <span>{eyebrow}</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1E1B4B] leading-[1.15]">
              <span className="block">{headingLine1}</span>
              <span className="block mt-2 min-h-[2.6em] sm:min-h-[1.35em]">
                <RotatingText
                  texts={resolvedKeywords}
                  effect="slide"
                  direction="up"
                  highlight={true}
                  highlightColor={highlightHex}
                  staggerFrom="last"
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                  rotationInterval={2200}
                />
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl">
              {subtitle}
            </p>

            {/* Compact 3-Column Stat Bar */}
            <div className="w-full max-w-lg bg-white/90 border border-zinc-200 rounded-xl px-4 py-3.5 grid grid-cols-3 divide-x divide-zinc-200">
              <div className="pr-3">
                <div className="text-lg sm:text-xl font-bold text-[#1E1B4B]">
                  12+ Years
                </div>
                <div className="text-[11px] font-medium text-zinc-600">
                  In Patna
                </div>
              </div>
              <div className="px-3">
                <div className={`text-lg sm:text-xl font-bold ${accentText}`}>
                  250+
                </div>
                <div className="text-[11px] font-medium text-zinc-600">
                  IIT &amp; NEET Selections
                </div>
              </div>
              <div className="pl-3">
                <div className="text-lg sm:text-xl font-bold text-[#1E1B4B]">
                  5,000+
                </div>
                <div className="text-[11px] font-medium text-zinc-600">
                  Students Mentored
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className={`${primaryBtn} text-white font-semibold px-6 py-3 rounded-lg text-sm transition-colors inline-flex items-center gap-2`}
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="bg-white hover:bg-zinc-50 text-[#1E1B4B] border border-zinc-300 font-semibold px-6 py-3 rounded-lg text-sm transition-colors"
              >
                {secondaryCtaLabel}
              </button>
            </div>
          </div>

          {/* Right Column: Jeeresult & Neetresult Carousel */}
          <div className="lg:col-span-6 w-full">
            <ResultHeroCarousel defaultSlide={defaultSlide} />
          </div>
        </div>

        {/* Bottom Quick-Navigation Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group bg-white border border-zinc-200 hover:border-[#522871]/50 rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-3 shadow-xs transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${item.iconBg}`}
                >
                  {item.icon}
                </div>
                <span className="font-bold text-sm text-[#1E1B4B] group-hover:text-[#522871] truncate">
                  {item.title}
                </span>
              </div>
              <span className="w-6 h-6 rounded-full bg-zinc-100 group-hover:bg-[#522871] text-zinc-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <EnrollmentForm
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialCourse={enrollCourse}
        />
      )}
    </section>
    {answerSummary && <ProgramAnswerSummary {...answerSummary} />}
    </>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  Users,
  CheckCircle,
  GraduationCap,
  Star,
  ArrowRight,
  Building2,
} from "lucide-react";
import { JEE_ACHIEVERS, NEET_ACHIEVERS } from "@/lib/toppersData";

export default function ResultsSection() {
  const [activeTab, setActiveTab] = useState<"jee" | "neet">("jee");

  const activeAchievers = activeTab === "jee" ? JEE_ACHIEVERS : NEET_ACHIEVERS;
  const featuredAchievers = activeAchievers.slice(0, 4);
  const rosterAchievers = activeAchievers.slice(4);
  const isNeet = activeTab === "neet";
  const accentText = isNeet ? "text-[#b72e2f]" : "text-[#522871]";
  const accentBg = isNeet ? "bg-[#b72e2f]" : "bg-[#522871]";
  const accentHover = isNeet ? "hover:bg-[#962526]" : "hover:bg-[#3f1d58]";
  const accentSoftBg = isNeet ? "bg-rose-50 text-[#b72e2f]" : "bg-purple-50 text-[#522871]";

  const highlights = [
    {
      count: "10,000+",
      label: "Students Guided",
      desc: "Classroom counseling and exam mentoring",
      icon: <Users className="w-5 h-5" />,
    },
    {
      count: "2,500+",
      label: "Total Selections",
      desc: "IITs, NITs, AIIMS, and state medical colleges",
      icon: <Award className="w-5 h-5" />,
    },
    {
      count: "500+",
      label: "Top Percentile Rankers",
      desc: "99+ percentile JEE and 650+ NEET scorers",
      icon: <Star className="w-5 h-5" />,
    },
    {
      count: "12+ Years",
      label: "Teaching Track Record",
      desc: "Consistent classroom results in Patna, Bihar",
      icon: <GraduationCap className="w-5 h-5" />,
    },
  ];

  const whyBetterResults = [
    "Permanent IITian and medical faculty",
    "Daily lecture-aligned practice sheets",
    "Weekly CBT and OMR mock tests",
    "Question-level accuracy reports",
    "1-on-1 daily doubt desks",
    "Parent progress reviews",
  ];

  return (
    <section className="w-full bg-white py-20 px-6 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-700">
              Verified Outcomes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1B4B] mt-2 tracking-tight">
              Selections &amp;{" "}
              <span className="font-serif italic text-[#522871]">Results</span>
            </h2>
          </div>
          <p className="text-zinc-700 text-sm sm:text-base max-w-md">
            IIT-JEE and NEET-UG college allotments from our Patna classroom batches.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#F8F8FA] p-6 rounded-xl border border-zinc-200 flex flex-col gap-3"
            >
              <div className="p-2.5 bg-white rounded-lg w-fit text-[#522871] border border-zinc-200">
                {item.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-[#1E1B4B]">
                  {item.count}
                </div>
                <div className="font-semibold text-zinc-800 text-sm mt-0.5">
                  {item.label}
                </div>
                <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Achievers & College Allotments Showcase */}
        <div className="mb-16 rounded-2xl border border-zinc-200 bg-[#F8F8FA] p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1E1B4B]">
                Classroom Achievers &amp; Allotted Colleges
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 mt-1">
                Verified student selections from our Saketpuri and Bajar Samiti, Patna centers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex p-1 bg-white rounded-lg border border-zinc-200"
                role="tablist"
                aria-label="Exam results filter"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "jee"}
                  onClick={() => setActiveTab("jee")}
                  className={`px-4 py-1.5 rounded-md font-semibold text-xs transition-colors ${
                    activeTab === "jee"
                      ? "bg-[#522871] text-white"
                      : "text-zinc-700 hover:text-zinc-900"
                  }`}
                >
                  IIT-JEE ({JEE_ACHIEVERS.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "neet"}
                  onClick={() => setActiveTab("neet")}
                  className={`px-4 py-1.5 rounded-md font-semibold text-xs transition-colors ${
                    activeTab === "neet"
                      ? "bg-[#b72e2f] text-white"
                      : "text-zinc-700 hover:text-zinc-900"
                  }`}
                >
                  NEET-UG ({NEET_ACHIEVERS.length})
                </button>
              </div>

              <Link
                href={isNeet ? "/result/neet" : "/result/jee"}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-colors ${accentBg} ${accentHover}`}
              >
                Full {isNeet ? "NEET" : "JEE"} Archive
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Featured Spotlight Cards (Top 4) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
            {featuredAchievers.map((student) => (
              <article
                key={student.image}
                className="bg-white rounded-xl border border-zinc-200 overflow-hidden flex flex-col hover:border-zinc-300 transition-colors"
              >
                <div className="relative aspect-[4/4.2] w-full bg-zinc-100 border-b border-zinc-200">
                  <Image
                    src={student.image}
                    alt={`${student.name} - ${student.college}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4 flex flex-col gap-1.5">
                  <span
                    className={`w-fit px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide uppercase ${accentSoftBg}`}
                  >
                    {student.exam}
                  </span>
                  <h4 className="font-bold text-base text-[#1E1B4B] leading-snug">
                    {student.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-zinc-700">
                    <Building2 className={`w-4 h-4 shrink-0 ${accentText}`} />
                    <span>{student.college}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Remaining Student & College Roster */}
          {rosterAchievers.length > 0 && (
            <div className="mt-6 pt-6 border-t border-zinc-200">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-700">
                  More {isNeet ? "Medical" : "Engineering"} College Allotments
                </h4>
                <span className="text-xs font-medium text-zinc-700">
                  {rosterAchievers.length} more selections
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {rosterAchievers.map((student) => (
                  <div
                    key={student.image}
                    className="bg-white rounded-xl border border-zinc-200 p-3 flex items-center gap-3.5 hover:border-zinc-300 transition-colors"
                  >
                    <div className="relative w-14 h-16 shrink-0 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200">
                      <Image
                        src={student.image}
                        alt={`${student.name} - ${student.college}`}
                        fill
                        loading="lazy"
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#1E1B4B] leading-snug">
                        {student.name}
                      </div>
                      <div className={`text-xs font-semibold mt-0.5 leading-snug ${accentText}`}>
                        {student.college}
                      </div>
                      <div className="text-[11px] text-zinc-700 mt-0.5">
                        {student.exam}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom 2-column summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-7">
            <h3 className="text-xl font-bold text-[#1E1B4B] mb-5">
              What Drives Consistent Ranks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {whyBetterResults.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="text-zinc-700 text-sm font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#522871] rounded-xl p-7 text-white flex flex-col justify-between border border-[#431F5E]">
            <div>
              <h3 className="text-xl font-bold mb-2">
                Join the Next Batch in Patna
              </h3>
              <p className="text-purple-100 text-sm leading-relaxed mb-6">
                Apply online or visit our Bajar Samiti / Saketpuri admission
                desk for batch counseling and TE-MAT scholarship registration.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admission"
                className="px-5 py-2.5 bg-white hover:bg-purple-50 text-[#522871] font-semibold rounded-lg text-sm transition-colors inline-flex items-center gap-2"
              >
                Apply Online
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold rounded-lg text-sm transition-colors"
              >
                Contact Admission Office
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

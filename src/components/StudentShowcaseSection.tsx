"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import {
  JEE_ACHIEVERS,
  NEET_ACHIEVERS,
  type StudentAchiever,
} from "@/lib/toppersData";

interface StudentShowcaseSectionProps {
  variant?:
    | "tabbed-archive"
    | "editorial-grid"
    | "split-spotlight"
    | "avatar-wall";
  category?: "all" | "jee" | "neet";
  title?: string;
  subtitle?: string;
  limit?: number;
}

export default function StudentShowcaseSection({
  variant = "editorial-grid",
  category = "all",
  title,
  subtitle,
  limit,
}: StudentShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<"jee" | "neet">(
    category === "neet" ? "neet" : "jee"
  );

  const getStudents = (): StudentAchiever[] => {
    let list: StudentAchiever[];
    if (variant === "tabbed-archive" || category === "all") {
      list = activeTab === "jee" ? JEE_ACHIEVERS : NEET_ACHIEVERS;
    } else if (category === "jee") {
      list = JEE_ACHIEVERS;
    } else {
      list = NEET_ACHIEVERS;
    }
    return limit ? list.slice(0, limit) : list;
  };

  const students = getStudents();
  const isNeetActive =
    category === "neet" ||
    ((variant === "tabbed-archive" || category === "all") &&
      activeTab === "neet");

  const defaultTitle =
    title ||
    (category === "jee"
      ? "IIT-JEE Classroom Achievers"
      : category === "neet"
      ? "NEET-UG Classroom Achievers"
      : "Our Classroom Achievers");

  const defaultSubtitle =
    subtitle ||
    "Students from our Patna classroom batches who qualified for IITs, NITs, AIIMS, and government medical colleges.";

  // Variant 1: Circular Avatar Wall (for Program Pages)
  if (variant === "avatar-wall") {
    return (
      <section className="w-full bg-white py-16 px-6 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-zinc-600">
                <Award
                  className={`w-4 h-4 ${
                    isNeetActive ? "text-[#b72e2f]" : "text-[#522871]"
                  }`}
                />
                Patna Classroom Results
              </span>
              <h2 className="text-3xl font-bold text-[#1E1B4B] mt-2 tracking-tight">
                {defaultTitle}
              </h2>
            </div>
            <Link
              href={isNeetActive ? "/result/neet" : "/result/jee"}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#522871] underline underline-offset-4 hover:text-[#3f1d58] shrink-0"
            >
              View full result archive <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
            {students.map((student) => (
              <div
                key={student.image}
                className="flex flex-col items-center text-center group"
              >
                <div
                  className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 p-1 bg-white transition-transform duration-200 group-hover:scale-105 ${
                    student.exam === "NEET-UG"
                      ? "border-rose-200 group-hover:border-[#b72e2f]"
                      : "border-purple-200 group-hover:border-[#522871]"
                  }`}
                >
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#F4F2F8]">
                    <Image
                      src={student.image}
                      alt={`${student.name} - ${student.exam} Achiever`}
                      fill
                      loading="lazy"
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <h3 className="font-bold text-sm text-[#1E1B4B] mt-3">
                  {student.name}
                </h3>
                <span
                  className={`text-xs font-semibold mt-0.5 ${
                    student.exam === "NEET-UG"
                      ? "text-[#b72e2f]"
                      : "text-[#522871]"
                  }`}
                >
                  {student.college}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Variant 2: Asymmetric Editorial Spotlight (1 Featured + Compact List)
  if (variant === "split-spotlight") {
    const featured = students[0];
    const rest = students.slice(1, 7);

    return (
      <section className="w-full bg-[#F8F8FA] py-16 px-6 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-zinc-600">
                <Award
                  className={`w-4 h-4 ${
                    isNeetActive ? "text-[#b72e2f]" : "text-[#522871]"
                  }`}
                />
                Verified Classroom Outcomes
              </span>
              <h2 className="text-3xl font-bold text-[#1E1B4B] tracking-tight leading-tight">
                {defaultTitle}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {defaultSubtitle}
              </p>

              {featured && (
                <div className="bg-white border border-zinc-200 rounded-xl p-4 flex items-center gap-4">
                  <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-[#F4F2F8] shrink-0 border border-zinc-200">
                    <Image
                      src={featured.image}
                      alt={featured.name}
                      fill
                      loading="lazy"
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                        featured.exam === "NEET-UG"
                          ? "bg-rose-50 text-[#b72e2f]"
                          : "bg-purple-50 text-[#522871]"
                      }`}
                    >
                      {featured.exam}
                    </span>
                    <h3 className="font-bold text-base text-[#1E1B4B] mt-1">
                      {featured.name}
                    </h3>
                    <p className="text-xs text-zinc-600">{featured.program}</p>
                  </div>
                </div>
              )}

              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  href={isNeetActive ? "/result/neet" : "/result/jee"}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors ${
                    isNeetActive
                      ? "bg-[#b72e2f] hover:bg-[#962526]"
                      : "bg-[#522871] hover:bg-[#3f1d58]"
                  }`}
                >
                  View All Results
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-zinc-300 bg-white text-[#1E1B4B] hover:bg-zinc-50 transition-colors"
                >
                  Join Next Batch
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {rest.map((student) => (
                <div
                  key={student.image}
                  className="bg-white border border-zinc-200 rounded-xl p-3.5 flex items-center gap-3.5 hover:border-[#522871]/40 transition-colors"
                >
                  <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[#F4F2F8] border border-zinc-200 shrink-0">
                    <Image
                      src={student.image}
                      alt={`${student.name} - ${student.exam}`}
                      fill
                      loading="lazy"
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#1E1B4B] truncate">
                      {student.name}
                    </h3>
                    <p className="text-xs text-zinc-600 truncate">
                      {student.program}
                    </p>
                    <span
                      className={`inline-block text-[10px] font-semibold mt-0.5 ${
                        student.exam === "NEET-UG"
                          ? "text-[#b72e2f]"
                          : "text-[#522871]"
                      }`}
                    >
                      {student.exam}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Variant 3 & 4: Full Editorial Grid / Tabbed Archive (for /result, /result/jee, /result/neet)
  return (
    <section className="w-full bg-[#F8F8FA] py-16 px-6 border-y border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
              Verified Student Outcomes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1B4B] mt-2 tracking-tight">
              {defaultTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 mt-2 max-w-2xl">
              {defaultSubtitle}
            </p>
          </div>

          {(variant === "tabbed-archive" || category === "all") && (
            <div className="inline-flex p-1 bg-white rounded-lg border border-zinc-200 self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab("jee")}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
                  activeTab === "jee"
                    ? "bg-[#522871] text-white"
                    : "text-zinc-600 hover:text-[#1E1B4B]"
                }`}
              >
                IIT-JEE ({JEE_ACHIEVERS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("neet")}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
                  activeTab === "neet"
                    ? "bg-[#b72e2f] text-white"
                    : "text-zinc-600 hover:text-[#1E1B4B]"
                }`}
              >
                NEET-UG ({NEET_ACHIEVERS.length})
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {students.map((student) => (
            <div
              key={student.image}
              className="bg-white rounded-xl border border-zinc-200 overflow-hidden hover:border-[#522871]/40 transition-colors flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full bg-[#F4F2F8] overflow-hidden border-b border-zinc-200">
                <Image
                  src={student.image}
                  alt={`${student.name} - ${student.exam} Achiever at Team Excellent Patna`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 24vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-3.5 sm:p-4 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm sm:text-base text-[#1E1B4B] truncate">
                    {student.name}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide shrink-0 ${
                      student.exam === "NEET-UG"
                        ? "bg-rose-50 text-[#b72e2f] border border-rose-200"
                        : "bg-purple-50 text-[#522871] border border-purple-200"
                    }`}
                  >
                    {student.exam}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 truncate">
                  {student.program}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

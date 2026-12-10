"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramHero from "@/components/ProgramHero";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";
import FAQSection from "@/components/FAQSection";
import ExploreLinks from "@/components/ExploreLinks";
import { Search, ChevronRight, Award, Download, Users, Star } from "lucide-react";

export default function JeeResult() {
  const [searchTerm, setSearchTerm] = useState("");

  const stats = [
    {
      label: "Total Selections",
      value: "150+",
      desc: "IITs, NITs & IIITs",
      icon: <Users className="w-5 h-5 text-[#522871]" />,
    },
    {
      label: "Highest Percentile",
      value: "99.87%",
      desc: "JEE Main 2025",
      icon: <Star className="w-5 h-5 text-[#522871]" />,
    },
    {
      label: "Top Rank Under 5000",
      value: "12 Students",
      desc: "JEE Advanced 2025",
      icon: <Award className="w-5 h-5 text-[#522871]" />,
    },
  ];

  const rankers = [
    {
      name: "Amit Kumar",
      rank: "AIR 1420",
      metric: "99.87 %ile",
      category: "JEE Advanced",
      initial: "AK",
    },
    {
      name: "Riya Kumari",
      rank: "AIR 2150",
      metric: "99.65 %ile",
      category: "JEE Advanced",
      initial: "RK",
    },
    {
      name: "Vikash Singh",
      rank: "AIR 3410",
      metric: "99.42 %ile",
      category: "JEE Advanced",
      initial: "VS",
    },
    {
      name: "Anjali Gupta",
      rank: "AIR 5120",
      metric: "99.18 %ile",
      category: "JEE Main",
      initial: "AG",
    },
  ];

  const updates = [
    {
      title: "JEE Advanced Part Test - II Results",
      date: "April 2026",
      type: "Result PDF",
    },
    {
      title: "JEE Mains Full Syllabus Mock Test - 5",
      date: "March 2026",
      type: "Answer Key",
    },
    {
      title: "JEE Advanced Practice Test - 12 (Paper 1 & 2)",
      date: "February 2026",
      type: "Result PDF",
    },
    {
      title: "JEE Mains Phase-1 Selection Report Card",
      date: "January 2026",
      type: "Report Card",
    },
  ];

  const resultFaqs = [
    {
      question: "How are IIT-JEE results verified at Team Excellent?",
      answer:
        "All JEE Main percentiles and JEE Advanced ranks published by Team Excellent Career Institute are authenticated with official NTA roll numbers, scorecards, and JoSAA admission allotment letters. Verification records are open for inspection at our Patna center.",
    },
    {
      question: "How many Team Excellent students qualified for JEE Advanced in 2025?",
      answer:
        "Over 85% of our classroom batch students qualified for JEE Advanced in 2025, with multiple students scoring above the 99th percentile in JEE Main.",
    },
    {
      question: "Which IITs and NITs have Team Excellent students been admitted to?",
      answer:
        "Our students have secured admissions in top institutions including IIT Kharagpur, IIT BHU, IIT Gandhinagar, IIT Dharwad, NIT Trichy, NIT Surathkal, NIT Patna, and IIIT Allahabad.",
    },
  ];

  const filteredUpdates = updates.filter((update) =>
    update.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <ProgramHero
        eyebrow="Verified Engineering Selections · Patna"
        headingLine1="IIT-JEE Results"
        headingLine2="& Top Rankers"
        subtitle="Documented JEE Main percentiles and JEE Advanced ranks from our Saketpuri, Patna classroom batches."
        accent="plum"
        defaultSlide="jee"
        enrollCourse="JEE"
      />
      <StudentShowcaseSection
        variant="editorial-grid"
        category="jee"
        title="IIT-JEE Classroom Achievers"
        subtitle="Students from our Patna classroom batches who qualified for IITs, NITs, and IIITs."
      />

      <main className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-[#F8F8FA] p-6 rounded-xl border border-zinc-200 flex items-center gap-5"
              >
                <div className="p-3 bg-white rounded-lg border border-zinc-200 shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#522871]">
                    {stat.value}
                  </div>
                  <div className="font-semibold text-[#1E1B4B] text-sm mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5">{stat.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Top Rankers */}
          <div className="mb-16">
            <div className="mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Top Performers
              </span>
              <h2 className="text-3xl font-bold text-[#1E1B4B] mt-1">
                JEE Achievers
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {rankers.map((ranker, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8F8FA] rounded-xl p-6 border border-zinc-200 text-center"
                >
                  <div className="w-14 h-14 bg-[#522871] text-white font-bold text-lg rounded-xl flex items-center justify-center mx-auto mb-4">
                    {ranker.initial}
                  </div>
                  <h3 className="font-bold text-[#1E1B4B] text-base">
                    {ranker.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#522871] mt-1">
                    {ranker.category}
                  </div>
                  <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 bg-white border border-zinc-200 rounded-md text-xs font-semibold text-[#1E1B4B]">
                    {ranker.rank} · {ranker.metric}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Result Sheets */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-[#1E1B4B] flex items-center gap-2">
                <Award className="w-5 h-5 text-[#b72e2f]" />
                Exam Result Sheets
              </h2>
              <div className="relative w-full md:w-72">
                <input
                  type="text"
                  placeholder="Search test results..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 text-sm bg-white border border-zinc-300 rounded-lg outline-none focus:border-[#522871]"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
              </div>
            </div>

            <div className="space-y-3">
              {filteredUpdates.length > 0 ? (
                filteredUpdates.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-xl border border-zinc-200 hover:border-[#522871]/40 transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#F8F8FA] border border-zinc-200 rounded-lg flex items-center justify-center text-[#522871] shrink-0">
                        <ChevronRight className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#1E1B4B] text-base">
                          {item.title}
                        </h3>
                        <p className="text-xs text-zinc-500 mt-0.5">{item.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline-block px-2.5 py-1 bg-purple-50 text-[#522871] border border-purple-200 rounded-md text-xs font-semibold">
                        {item.type}
                      </span>
                      <button
                        className="p-2 bg-[#F8F8FA] hover:bg-[#522871] hover:text-white border border-zinc-200 rounded-lg text-zinc-600 transition-colors"
                        aria-label="Download Result"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 bg-[#F8F8FA] rounded-xl border border-dashed border-zinc-300 text-zinc-500 text-sm">
                  No matching test sheets found.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <FAQSection
        faqs={resultFaqs}
        title="Frequently Asked Questions on JEE Results"
      />
      <ExploreLinks />
      <Footer />
    </>
  );
}

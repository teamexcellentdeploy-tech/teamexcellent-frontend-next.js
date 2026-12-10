"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramHero from "@/components/ProgramHero";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";
import ExploreLinks from "@/components/ExploreLinks";
import FAQSection from "@/components/FAQSection";
import { Search, ChevronRight, Award, Download, Users, Star } from "lucide-react";

export default function NeetResult() {
  const [searchTerm, setSearchTerm] = useState("");

  const stats = [
    {
      label: "Total Selections",
      value: "100+",
      desc: "MBBS, BDS & AYUSH",
      icon: <Users className="w-5 h-5 text-[#b72e2f]" />,
    },
    {
      label: "Highest Marks",
      value: "685 / 720",
      desc: "NEET UG 2025",
      icon: <Star className="w-5 h-5 text-[#b72e2f]" />,
    },
    {
      label: "AIR Under 1000",
      value: "3 Students",
      desc: "NEET UG 2025",
      icon: <Award className="w-5 h-5 text-[#b72e2f]" />,
    },
  ];

  const rankers = [
    {
      name: "Rakesh Malhotra",
      rank: "AIR 482",
      metric: "685 Marks",
      category: "NEET UG",
      initial: "RM",
    },
    {
      name: "Nisha Bharti",
      rank: "AIR 984",
      metric: "672 Marks",
      category: "NEET UG",
      initial: "NB",
    },
    {
      name: "Aditya Ranjan",
      rank: "AIR 1650",
      metric: "660 Marks",
      category: "NEET UG",
      initial: "AR",
    },
    {
      name: "Puja Sen",
      rank: "AIR 2890",
      metric: "650 Marks",
      category: "NEET UG",
      initial: "PS",
    },
  ];

  const updates = [
    {
      title: "NEET Grand Mock Test - 10 Results",
      date: "April 2026",
      type: "Result PDF",
    },
    {
      title: "NEET NCERT Biology Unit Test Answer Key",
      date: "March 2026",
      type: "Answer Key",
    },
    {
      title: "NEET Physics Concept Drill Marksheet",
      date: "March 2026",
      type: "Result PDF",
    },
    {
      title: "NEET Full Syllabus Practice Test - 3",
      date: "February 2026",
      type: "Result PDF",
    },
  ];

  const resultFaqs = [
    {
      question: "How can I verify Team Excellent's NEET results?",
      answer:
        "All results published by Team Excellent Career Institute are supported by official NTA roll numbers, scorecards, and admission allotment letters for AIIMS, PMCH, NMCH, IGIMS, and other medical colleges. Parents and students can verify these credentials at our Saketpuri center.",
    },
    {
      question: "What medical colleges have Team Excellent students joined?",
      answer:
        "Our students have secured MBBS seats in premier government institutions including AIIMS Patna, PMCH Patna, NMCH Patna, IGIMS, DMCH Darbhanga, JLNMC Bhagalpur, and other national medical colleges.",
    },
    {
      question: "What was the highest score achieved by Team Excellent students in NEET 2025?",
      answer:
        "In NEET 2025, our top student achieved 685/720 with a 99.87 percentile, securing an All India Rank of 482.",
    },
  ];

  const filteredUpdates = updates.filter((update) =>
    update.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <ProgramHero
        eyebrow="Verified Medical Selections · Patna"
        headingLine1="NEET UG Results"
        headingLine2="& Medical Rankers"
        subtitle="Verified NEET UG scores and MBBS admissions across AIIMS Patna, PMCH, NMCH, and IGIMS from our classroom batches."
        accent="crimson"
        defaultSlide="neet"
        enrollCourse="NEET UG"
      />
      <StudentShowcaseSection
        variant="editorial-grid"
        category="neet"
        title="NEET-UG Classroom Achievers"
        subtitle="Medical aspirants from our Patna classroom batches who achieved top NEET-UG scores."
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
                  <div className="text-2xl font-bold text-[#b72e2f]">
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
                NEET Achievers
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {rankers.map((ranker, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8F8FA] rounded-xl p-6 border border-zinc-200 text-center"
                >
                  <div className="w-14 h-14 bg-[#b72e2f] text-white font-bold text-lg rounded-xl flex items-center justify-center mx-auto mb-4">
                    {ranker.initial}
                  </div>
                  <h3 className="font-bold text-[#1E1B4B] text-base">
                    {ranker.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#b72e2f] mt-1">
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
                  className="w-full pl-4 pr-10 py-2 text-sm bg-white border border-zinc-300 rounded-lg outline-none focus:border-[#b72e2f]"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
              </div>
            </div>

            <div className="space-y-3">
              {filteredUpdates.length > 0 ? (
                filteredUpdates.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-xl border border-zinc-200 hover:border-[#b72e2f]/40 transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#F8F8FA] border border-zinc-200 rounded-lg flex items-center justify-center text-[#b72e2f] shrink-0">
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
                      <span className="hidden sm:inline-block px-2.5 py-1 bg-rose-50 text-[#b72e2f] border border-rose-200 rounded-md text-xs font-semibold">
                        {item.type}
                      </span>
                      <button
                        className="p-2 bg-[#F8F8FA] hover:bg-[#b72e2f] hover:text-white border border-zinc-200 rounded-lg text-zinc-600 transition-colors"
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
        title="Frequently Asked Questions on NEET Results"
      />
      <ExploreLinks />
      <Footer />
    </>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramHero from "@/components/ProgramHero";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";
import ExploreLinks from "@/components/ExploreLinks";
import { ChevronRight, Award } from "lucide-react";

export default function Result() {
  return (
    <>
      <Navbar />
      <ProgramHero
        eyebrow="Verified Selections · IIT-JEE & NEET UG"
        headingLine1="Examination Results"
        headingLine2="& Classroom Achievers"
        subtitle="Explore verified selections from our Patna classroom batches across IIT-JEE Main, JEE Advanced, and NEET UG, or look up individual test scorecards in the Student Portal."
        accent="plum"
        defaultSlide="jee"
        enrollCourse="Free Demo"
      />

      <StudentShowcaseSection
        variant="tabbed-archive"
        category="all"
        title="IIT-JEE & NEET-UG Achievers"
        subtitle="Switch between Engineering (IIT-JEE) and Medical (NEET-UG) batches to view our classroom achievers from Patna."
      />

      <main className="w-full bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#1E1B4B] flex items-center gap-2">
              <Award className="w-6 h-6 text-[#b72e2f]" />
              Recent Test &amp; Result Updates
            </h2>
            <Link
              href="/student-portal"
              className="text-sm font-semibold text-[#522871] underline underline-offset-4 hover:text-[#3f1d58]"
            >
              Open Student Portal →
            </Link>
          </div>

          <div className="space-y-3">
            {[
              {
                title: "NEET-UG & AIIMS Classroom Test Series Results",
                date: "Updated regularly in Student Portal",
                status: "Published",
                href: "/result/neet",
              },
              {
                title: "IIT-JEE Main & Advanced CBT Rank List",
                date: "Updated after every Sunday CBT mock",
                status: "Published",
                href: "/result/jee",
              },
              {
                title: "TE-MAT Scholarship Exam Scorecards",
                date: "Check individual marks by Roll Number",
                status: "Available",
                href: "/scholarship",
              },
            ].map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="group bg-[#F8F8FA] p-5 rounded-xl border border-zinc-200 hover:border-[#522871]/40 transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white border border-zinc-200 rounded-lg flex items-center justify-center text-[#522871] group-hover:bg-[#522871] group-hover:text-white transition-colors shrink-0">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E1B4B] text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-0.5">{item.date}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  {item.status}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <ExploreLinks />
      <Footer />
    </>
  );
}

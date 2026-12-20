"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import ProgramHero from "@/components/ProgramHero";
import StudentMarks from "@/components/StudentMarks";
import CbtSection from "@/components/CbtSection";
import ExploreLinks from "@/components/ExploreLinks";
import Footer from "@/components/Footer";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function Student() {
  return (
    <>
      <Navbar />

      <ProgramHero
        eyebrow="Student Portal · AITS Online Practice & Marks"
        headingLine1="AITS Online Practice"
        headingLine2="& Student Scorecards"
        subtitle="Check your TE-MAT scholarship marksheet, download your official report card PDF, or launch the AITS Online Examination Practice Centre for JEE, NEET, and Board mock tests."
        accent="plum"
        defaultSlide="jee"
        primaryCtaLabel="Book Free Demo"
        secondaryCtaLabel="Enquire Now"
        enrollCourse="Student Portal"
      />

      {/* AITS Direct Practice Banner */}
      <section className="w-full bg-white py-10 px-6 border-b border-zinc-200">
        <div className="max-w-5xl mx-auto bg-[#F4F2F8] border border-purple-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Online CBT Platform
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B4B] mt-1">
              AITS Online Examination Practice Centre
            </h2>
            <p className="text-sm text-zinc-600 mt-1.5 max-w-xl">
              Attempt timed JEE, NEET, Board, and NCERT mock tests online from
              home or at our Patna CBT lab.
            </p>
          </div>
          <a
            href="https://teamexcellent-aits.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#522871] hover:bg-[#3f1d58] text-white text-sm font-semibold rounded-lg transition-colors shrink-0"
          >
            <span>Open AITS Portal</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <StudentMarks isPageHeader={false} />
      <CbtSection />
      <ExploreLinks />
      <Footer />
    </>
  );
}

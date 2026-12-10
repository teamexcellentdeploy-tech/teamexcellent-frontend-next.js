"use client";

import React, { useState } from 'react'
import ProgramHero from "@/components/ProgramHero";
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import EnrollmentForm from "@/components/EnrollmentForm"
import { GraduationCap, CheckCircle, Calendar } from 'lucide-react'
import TrustedSection from "@/components/TrustedSection"
import Testimonials from "@/components/Testimonials"
import ExploreLinks from "@/components/ExploreLinks"

export default function Class7() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      

      <Navbar />

      <ProgramHero
        eyebrow="Junior Foundation · Class 7"
        headingLine1="Class 7 Foundation"
        headingLine2="Coaching in Patna"
        subtitle="Deepen logical reasoning and core Science & Math skills in Class 7 with small batches and interactive classroom guidance."
        accent="blue"
        defaultSlide="jee"
        enrollCourse="Class 7"
      />
      <main className="min-h-screen bg-[#F8F8FA] pt-14 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E1B4B] mb-6 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-[#2563eb]" />
                Course Features
              </h2>
              <ul className="space-y-4">
                {[
                  "In-depth focus on CBSE/ICSE school board syllabus with high-tier concepts.",
                  "Frequent mental ability reasoning worksheets (DPPs).",
                  "Expert mentors guiding students on formula derivations and step proofs.",
                  "Personalized academic performance reports shared monthly with parents."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-600 text-sm">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[#1E1B4B] mb-6 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-[#b72e2f]" />
                  Batch Information
                </h2>
                <div className="space-y-3 text-sm text-gray-600 mb-6">
                  <p className="flex justify-between py-2 border-b border-gray-100">
                    <strong className="text-gray-700">Course Duration:</strong>
                    <span>1 Year Program</span>
                  </p>
                  <p className="flex justify-between py-2 border-b border-gray-100">
                    <strong className="text-gray-700">Class Frequency:</strong>
                    <span>3 Days a Week</span>
                  </p>
                  <p className="flex justify-between py-2 border-b border-gray-100">
                    <strong className="text-gray-700">Subjects Covered:</strong>
                    <span>Mathematics, Science, English, Mental Ability</span>
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(true)}
                className="w-full py-3 bg-[#b72e2f] hover:bg-[#a02829] text-white font-bold rounded-xl text-sm transition-all shadow-md active:scale-95"
              >
                Inquire Batch Details
              </button>
            </div>
          </div>

        </div>
        <TrustedSection />
        <Testimonials />
        <ExploreLinks />
      </main>

      <EnrollmentForm 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        initialCourse="School Foundation Course (Class 6-10)" 
      />

      <Footer />
    </>
  )
}

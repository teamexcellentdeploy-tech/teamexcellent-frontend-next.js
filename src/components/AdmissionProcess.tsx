"use client";

import React, { useState } from "react";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import Link from "next/link";
import { ClipboardCheck, ArrowRight, Check } from "lucide-react";
import EnrollmentForm from "./EnrollmentForm";
import FAQSection from "./FAQSection";
import { admissionFaqs } from "@/lib/faqs";

export default function AdmissionProcess() {
  const steps = [
    {
      id: 1,
      title: "Submit Enquiry",
      description:
        "Contact Team Excellent online or at our Patna campus for batch schedules and fee details.",
    },
    {
      id: 2,
      title: "Appear for TE-MAT",
      description:
        "Take the Team Excellent Mentorship & Admission Test to assess your current preparation level.",
    },
    {
      id: 3,
      title: "Scholarship Evaluation",
      description:
        "Qualify for up to 100% tuition fee waivers based on your TE-MAT score.",
    },
    {
      id: 4,
      title: "Document Verification",
      description:
        "Submit class mark sheets, Aadhaar ID proof, and passport photographs at the admission desk.",
    },
    {
      id: 5,
      title: "Confirm Enrollment",
      description:
        "Complete registration, receive your study kit, and begin classroom sessions.",
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState("");

  const handleOpenModal = (course = "") => {
    setModalCourse(course);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full">
      <ProgramHero
        eyebrow="Admissions Open 2026–27 · TE-MAT Scholarship"
        headingLine1="Admission Procedure"
        headingLine2="& Guidelines"
        subtitle="Follow five simple steps to enroll in our IIT-JEE, NEET UG, or Class 6–10 Foundation batches at our Patna campus."
        accent="plum"
        defaultSlide="jee"
        enrollCourse=""
      />

      <InPageJumpLinks
        items={[
          { label: "Step-by-Step Process", href: "#admission-steps" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />

      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Enrollment Steps
            </span>
            <h2 id="admission-steps" className="text-3xl font-bold text-zinc-900 mt-1 scroll-mt-24">
              Step-by-Step Process
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="flex items-start gap-5 p-6 bg-[#F8F8FA] rounded-xl border border-zinc-200"
              >
                <span className="text-2xl font-bold text-[#522871] tabular-nums shrink-0">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="text-zinc-600 mt-1.5 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* TE-MAT Scholarship Slabs */}
          <div className="mt-16 bg-[#F8F8FA] border border-zinc-200 rounded-xl p-8">
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                TE-MAT Scholarship Slabs
              </span>
              <h3 className="text-2xl font-bold text-zinc-900 mt-1">
                Merit-Based Tuition Fee Waivers
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  pct: "100%",
                  label: "Full Waiver",
                  desc: "Top 10 rankers in TE-MAT entrance exam",
                  color: "text-[#522871]",
                },
                {
                  pct: "75%",
                  label: "Scholarship",
                  desc: "Score above 90% marks in TE-MAT",
                  color: "text-[#b72e2f]",
                },
                {
                  pct: "50%",
                  label: "Scholarship",
                  desc: "Score 75% to 89% marks in TE-MAT",
                  color: "text-zinc-900",
                },
                {
                  pct: "25%",
                  label: "Scholarship",
                  desc: "Score 60% to 74% marks in TE-MAT",
                  color: "text-emerald-700",
                },
              ].map((slab, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-zinc-200 p-5 rounded-lg"
                >
                  <div className={`text-3xl font-bold ${slab.color} mb-1`}>
                    {slab.pct}
                  </div>
                  <div className="text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-1.5">
                    {slab.label}
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {slab.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents */}
          <div className="mt-10 bg-white border border-zinc-200 rounded-xl p-8">
            <h3 className="text-xl font-bold text-zinc-900 mb-5 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-[#522871]" />
              Required Documents Checklist
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-zinc-700">
              {[
                "4 recent passport-size photographs",
                "Mark sheet copy of previous qualifying exam",
                "Aadhaar Card or valid student ID proof",
                "TE-MAT admit card and score card",
                "Duly filled admission form",
                "Parent/guardian contact and ID details",
              ].map((doc, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contextual Links */}
          <div className="mt-10 p-6 bg-[#F8F8FA] rounded-xl border border-zinc-200">
            <p className="text-zinc-700 text-sm leading-relaxed">
              Explore details of our{" "}
              <Link
                href="/iit-jee-coaching-in-patna"
                className="font-semibold text-[#522871] underline underline-offset-2"
              >
                IIT-JEE Coaching
              </Link>
              ,{" "}
              <Link
                href="/neet-coaching-in-patna"
                className="font-semibold text-[#522871] underline underline-offset-2"
              >
                NEET UG Medical Prep
              </Link>
              , and{" "}
              <Link
                href="/class-6-to-10"
                className="font-semibold text-[#522871] underline underline-offset-2"
              >
                Classes 6–10 Foundation
              </Link>
              , or reach out via our{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#b72e2f] underline underline-offset-2"
              >
                Contact Us Page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <InlineEnquirySection />
      <FAQSection faqs={admissionFaqs} />

      <EnrollmentForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialCourse={modalCourse}
      />
    </div>
  );
}

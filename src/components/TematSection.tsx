"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Check, ArrowRight } from "lucide-react";

const EnrollmentForm = dynamic(() => import("./EnrollmentForm"), {
  ssr: false,
});

export default function TematSection({
  theme = "purple",
}: {
  theme?: "purple" | "red";
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const bgClass = theme === "red" ? "bg-[#7f1d1d]" : "bg-[#522871]";

  return (
    <section className="w-full bg-[#F8F8FA] py-16 px-6 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div
          className={`${bgClass} rounded-2xl p-8 sm:p-12 text-white border border-black/10`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-white/15 text-white text-xs font-semibold uppercase px-3 py-1 rounded-md tracking-wider border border-white/20">
                TE-MAT Scholarship Test
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-5 mb-4 tracking-tight leading-tight">
                Up to 100% Tuition Scholarship on{" "}
                <span className="font-serif italic font-normal">
                  JEE &amp; NEET Batches
                </span>
              </h2>
              <p className="text-white/85 text-sm sm:text-base mb-7 leading-relaxed max-w-2xl">
                Students applying for{" "}
                <Link
                  href="/iit-jee-coaching-in-patna"
                  className="text-white font-semibold underline underline-offset-4"
                >
                  IIT-JEE
                </Link>{" "}
                or{" "}
                <Link
                  href="/neet-coaching-in-patna"
                  className="text-white font-semibold underline underline-offset-4"
                >
                  NEET UG
                </Link>{" "}
                can appear in TE-MAT (Team Excellent Mentorship &amp; Admission
                Test) for merit-based fee waivers. Review the{" "}
                <Link
                  href="/admission"
                  className="text-white font-semibold underline underline-offset-4"
                >
                  admission steps
                </Link>{" "}
                or check our{" "}
                <Link
                  href="/rank-predictor"
                  className="text-white font-semibold underline underline-offset-4"
                >
                  rank predictor
                </Link>
                .
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-zinc-900 hover:bg-zinc-100 font-semibold px-6 py-3 rounded-lg text-sm transition-colors inline-flex items-center gap-2"
                >
                  Register for TE-MAT
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/90 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Zero registration fee
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Online &amp; offline modes
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/20">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
                  alt="Students preparing for scholarship test"
                  fill
                  sizes="(max-width: 1024px) 92vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <EnrollmentForm
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialCourse="TE-MAT Scholarship"
        />
      )}
    </section>
  );
}

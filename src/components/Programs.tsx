"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import Jee from "@/assets/Jee.webp";
import Neet from "@/assets/Neet.webp";
import Foundation from "@/assets/Foundation.webp";

const EnrollmentForm = dynamic(() => import("./EnrollmentForm"), {
  ssr: false,
});

export default function Programs() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const openModal = (course: string) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const programs = [
    {
      id: 1,
      title: "IIT-JEE Entrance (Main & Advanced)",
      description:
        "Classroom batches in Physics, Chemistry, and Mathematics with graded problem sheets, DPPs, and NTA-mode CBT mock tests.",
      image: Jee,
      link: "/iit-jee-coaching-in-patna",
      tag: "Class 11, 12 & Dropper",
      accentColor: "bg-[#522871] hover:bg-[#3f1d58]",
      topBorder: "border-t-[#522871]",
    },
    {
      id: 2,
      title: "NEET UG Medical Program",
      description:
        "Line-by-line NCERT Biology, Physical & Organic Chemistry, and Physics numericals paired with 100+ simulated OMR tests.",
      image: Neet,
      link: "/neet-coaching-in-patna",
      tag: "Class 11, 12 & Dropper",
      accentColor: "bg-[#b72e2f] hover:bg-[#962526]",
      topBorder: "border-t-[#b72e2f]",
    },
    {
      id: 3,
      title: "School Foundation (Class 6–10)",
      description:
        "Concept-building in Science and Mathematics tailored for school boards, NTSE, and junior science Olympiads.",
      image: Foundation,
      link: "/class-6-to-10",
      tag: "Classes 6 to 10",
      accentColor: "bg-[#1D4ED8] hover:bg-[#1E40AF]",
      topBorder: "border-t-[#1D4ED8]",
    },
  ];

  return (
    <section className="w-full bg-[#F8F8FA] py-20 px-6 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
              Classroom Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E1B4B] mt-2 tracking-tight">
              Academic{" "}
              <span className="font-serif italic text-[#522871]">Programs</span>
            </h2>
          </div>
          <p className="text-zinc-600 text-sm sm:text-base max-w-md">
            Offline classroom courses at our Saketpuri, Patna campus with small
            batch sizes and dedicated doubt counters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program) => (
            <div
              key={program.id}
              className={`bg-white rounded-xl overflow-hidden border border-zinc-200 border-t-4 ${program.topBorder} flex flex-col h-full hover:border-zinc-300 transition-colors`}
            >
              <div className="relative h-52 overflow-hidden bg-zinc-100">
                <Image
                  src={program.image}
                  alt={`${program.title} coaching at Team Excellent Patna`}
                  className="w-full h-full object-cover"
                  width={400}
                  height={208}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="absolute top-3 right-3 bg-white/95 text-zinc-800 px-3 py-1 rounded-md text-xs font-semibold border border-zinc-200">
                  {program.tag}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#1E1B4B] mb-2.5">
                  {program.title}
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-100">
                  <button
                    onClick={() => openModal(program.title)}
                    className={`${program.accentColor} text-white text-center py-2.5 rounded-lg text-sm font-semibold transition-colors`}
                  >
                    Enroll Now
                  </button>
                  <Link
                    href={program.link}
                    className="bg-white border border-zinc-300 text-zinc-800 hover:bg-zinc-50 text-center py-2.5 rounded-lg text-sm font-semibold transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-5 bg-white rounded-xl border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-700 text-sm font-medium">
            Need help choosing between 1-year, 2-year, or dropper batches, or
            checking hostel options near Bajar Samiti?
          </p>
          <Link
            href="/contact"
            className="text-sm font-semibold text-[#522871] hover:text-[#3f1d58] underline underline-offset-4 shrink-0"
          >
            Speak with our Patna counseling desk →
          </Link>
        </div>
      </div>

      {isModalOpen && (
        <EnrollmentForm
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialCourse={selectedCourse}
        />
      )}
    </section>
  );
}

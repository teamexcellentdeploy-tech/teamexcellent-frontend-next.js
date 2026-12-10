"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Monitor, Cpu, Clock, CheckCircle2, ArrowRight } from "lucide-react";

export default function CbtSection() {
  const [selectedAns, setSelectedAns] = useState<string | null>(null);

  const stats = [
    { label: "CBT Terminals", value: "50+" },
    { label: "Simulated Tests", value: "100+" },
    { label: "Diagnostic Reports", value: "Instant" },
  ];

  return (
    <section className="w-full py-20 px-6 bg-[#F4F2F8] text-[#1E1B4B] border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <span className="inline-flex items-center gap-2 rounded-md border border-purple-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#522871]">
              <Monitor className="w-4 h-4 text-[#522871]" />
              On-Campus CBT Lab
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#1E1B4B]">
              Computer-Based Testing (CBT){" "}
              <span className="font-serif italic font-semibold text-[#522871]">
                Exam Simulator
              </span>
            </h2>

            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-xl">
              Our Patna campus includes a dedicated Computer-Based Testing lab
              mirroring the official NTA JEE interface, complete with live
              countdown timers, question palettes, and post-test accuracy
              breakdowns.
            </p>

            <div className="grid grid-cols-3 gap-4 w-full max-w-md my-2">
              {stats.map((s, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-zinc-200 p-3.5 rounded-lg text-center"
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#522871]">
                    {s.value}
                  </div>
                  <p className="text-[11px] text-zinc-700 font-semibold mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/test-series"
                className="inline-flex items-center gap-2 rounded-lg bg-[#522871] hover:bg-[#3f1d58] px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                Explore Test Series
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/student-portal"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors"
              >
                Open Student Portal
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 w-full flex justify-center">
            <div className="bg-white border border-zinc-200 rounded-xl p-5 sm:p-6 w-full max-w-lg shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4 mb-4 text-xs font-semibold text-zinc-600">
                <span className="flex items-center gap-2 text-[#522871]">
                  <Cpu className="w-4 h-4" />
                  NTA JEE / NEET Simulator
                </span>
                <span className="flex items-center gap-1.5 bg-rose-50 text-[#b72e2f] px-2.5 py-1 rounded-md border border-rose-200">
                  <Clock className="w-3.5 h-3.5" />
                  02:45:19
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                <div className="sm:col-span-8 space-y-4">
                  <div className="bg-[#F8F8FA] border border-zinc-200 p-4 rounded-lg">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#522871]">
                      Question 04 · Single Choice
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-800 mt-1.5 font-medium">
                      If the current through a resistor is increased by 100%,
                      the percentage increase in the power dissipated across it
                      will be (assuming resistance remains constant):
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    {[
                      { key: "A", text: "100%" },
                      { key: "B", text: "200%" },
                      { key: "C", text: "300%" },
                      { key: "D", text: "400%" },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => setSelectedAns(opt.key)}
                        className={`w-full text-left p-3 rounded-lg border flex items-center justify-between transition-colors ${
                          selectedAns === opt.key
                            ? "bg-purple-50 border-[#522871] text-[#522871] font-semibold"
                            : "bg-white border-zinc-200 hover:bg-zinc-50 text-zinc-700"
                        }`}
                      >
                        <span>
                          {opt.key}. {opt.text}
                        </span>
                        {selectedAns === opt.key && (
                          <CheckCircle2 className="w-4 h-4 text-[#522871]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-4 bg-[#F8F8FA] border border-zinc-200 p-4 rounded-lg flex flex-col justify-between">
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 mb-3 text-center">
                      Palette
                    </h3>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { num: 1, status: "answered" },
                        { num: 2, status: "answered" },
                        { num: 3, status: "unanswered" },
                        { num: 4, status: "active" },
                        { num: 5, status: "review" },
                        { num: 6, status: "unvisited" },
                        { num: 7, status: "unvisited" },
                        { num: 8, status: "unvisited" },
                        { num: 9, status: "unvisited" },
                        { num: 10, status: "unvisited" },
                        { num: 11, status: "unvisited" },
                        { num: 12, status: "unvisited" },
                      ].map((item) => (
                        <div
                          key={item.num}
                          className={`w-7 h-7 rounded flex items-center justify-center text-[10px] font-bold border ${
                            item.status === "answered"
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : item.status === "unanswered"
                              ? "bg-[#b72e2f] border-[#b72e2f] text-white"
                              : item.status === "review"
                              ? "bg-[#522871] border-[#522871] text-white"
                              : item.status === "active"
                              ? "bg-white border-[#522871] text-[#522871] ring-2 ring-[#522871]/20"
                              : "bg-white border-zinc-200 text-zinc-700"
                          }`}
                        >
                          {item.num}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-200 space-y-1.5 text-[10px] font-medium text-zinc-600">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 bg-emerald-600 rounded-xs" />{" "}
                      Answered
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 bg-[#b72e2f] rounded-xs" />{" "}
                      Unanswered
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 bg-[#522871] rounded-xs" />{" "}
                      Review
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-zinc-200 pt-4 mt-5 text-xs font-semibold">
                <button
                  onClick={() => setSelectedAns(null)}
                  className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 rounded-md text-zinc-700"
                >
                  Clear
                </button>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-md">
                    Mark Review
                  </button>
                  <button className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 rounded-md text-white">
                    Save &amp; Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

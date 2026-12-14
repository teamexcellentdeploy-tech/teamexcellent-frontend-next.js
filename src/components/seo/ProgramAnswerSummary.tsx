import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export interface ProgramAnswerProps {
  heading: string;
  answer: string;
  facts: Array<{ label: string; value: string }>;
  accent?: "plum" | "crimson" | "blue";
  sourceNote?: string;
}

export default function ProgramAnswerSummary({
  heading,
  answer,
  facts,
  accent = "plum",
  sourceNote = "Curriculum reviewed by Albert Newwel (M.Tech, IIT-BHU) & Team Excellent Faculty · Updated 2026–27",
}: ProgramAnswerProps) {
  const accentBorder =
    accent === "crimson"
      ? "border-l-[#b72e2f]"
      : accent === "blue"
      ? "border-l-[#1D4ED8]"
      : "border-l-[#522871]";

  const accentText =
    accent === "crimson"
      ? "text-[#b72e2f]"
      : accent === "blue"
      ? "text-[#1D4ED8]"
      : "text-[#522871]";

  return (
    <section
      aria-label="Program Quick Summary"
      className="w-full bg-white border-b border-zinc-200 py-8 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`rounded-2xl border border-zinc-200 border-l-4 ${accentBorder} bg-[#F8F8FA] p-5 sm:p-7`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#1E1B4B]">
              {heading}
            </h2>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-600 bg-white border border-zinc-200 px-2.5 py-1 rounded-md">
              <ShieldCheck className={`w-3.5 h-3.5 ${accentText}`} />
              Verified Patna Classroom Program
            </span>
          </div>

          <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-4xl">
            {answer}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5 pt-4 border-t border-zinc-200">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="bg-white rounded-xl border border-zinc-200/80 px-3.5 py-2.5"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  {fact.label}
                </dt>
                <dd className="text-xs sm:text-sm font-bold text-[#1E1B4B] mt-0.5 flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${accentText}`} />
                  <span>{fact.value}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
            <span>{sourceNote}</span>
            <Link
              href="/contact"
              className={`font-semibold ${accentText} hover:underline`}
            >
              Book Free Demo &amp; Fee Breakdown →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

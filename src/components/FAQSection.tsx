import React from "react";
import { ChevronDown } from "lucide-react";
import FaqSchema from "@/components/seo/FaqSchema";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function FAQSection({
  faqs,
  title = "Frequently Asked Questions",
  id = "faqs",
  withSchema = true,
}: {
  faqs: FaqItem[];
  title?: string;
  id?: string;
  withSchema?: boolean;
}) {
  return (
    <section
      id={id}
      className="w-full bg-white py-20 px-6 border-b border-zinc-200 scroll-mt-24"
    >
      {withSchema && <FaqSchema faqs={faqs} title={title} />}
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
            Common Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mt-2 tracking-tight">
            {title}
          </h2>
        </div>

        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {faqs.map((faq, index) => (
            <details key={index} className="group py-5">
              <summary className="w-full flex justify-between items-center gap-4 text-left cursor-pointer list-none">
                <h3 className="text-base sm:text-lg font-semibold text-zinc-900 group-hover:text-[#522871] transition-colors">
                  {faq.question}
                </h3>
                <ChevronDown className="w-5 h-5 text-zinc-600 shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-[#522871]" />
              </summary>
              <p className="text-zinc-700 mt-3 text-sm sm:text-base leading-relaxed pr-6">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

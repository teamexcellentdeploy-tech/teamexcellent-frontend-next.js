import Link from "next/link";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import FaqSchema from "@/components/seo/FaqSchema";
import {
  CheckCircle2,
  ArrowRight,
  Users,
  BookOpen,
  Award,
  ClipboardCheck,
  ChevronDown,
  MapPin,
  PhoneCall,
} from "lucide-react";

const COMPARISON_MATRIX = [
  {
    parameter: "Batch Size",
    teamExcellent: "35–45 students per classroom batch",
    largeChain: "Often 100–250+ students in flagship/peak batches (confirm locally)",
    onlineApp: "Unlimited live/recorded viewers",
  },
  {
    parameter: "Doubt Resolution",
    teamExcellent: "Daily 1-on-1 in-person doubt desk with subject faculty",
    largeChain: "Scheduled doubt counters or teaching assistants (varies by centre)",
    onlineApp: "Chat/ticket queues or community forums",
  },
  {
    parameter: "Testing & Review",
    teamExcellent: "Weekly NTA-mode CBT (JEE) & OMR (NEET) + Student Portal analytics",
    largeChain: "Large All-India test series pool with national rank benchmarking",
    onlineApp: "Self-paced online quizzes & automated scorecards",
  },
  {
    parameter: "Parent Feedback & Attendance",
    teamExcellent: "Direct Saketpuri campus check-ins & regular score updates",
    largeChain: "SMS/app alerts; limited individual mentor interaction",
    onlineApp: "Self-monitored; high risk of backlog without discipline",
  },
  {
    parameter: "Fee & Scholarship",
    teamExcellent: "Transparent written breakdown + up to 100% waiver via TE-MAT",
    largeChain: "National fee slabs + centre-specific scholarship tests",
    onlineApp: "Low subscription cost; no physical classroom or OMR/CBT lab",
  },
  {
    parameter: "Best Suited For",
    teamExcellent: "Students wanting small-batch accountability & daily mentor access in Patna",
    largeChain: "Students thriving independently in large national peer cohorts",
    onlineApp: "Self-disciplined learners supplementing school or revising specific chapters",
  },
];

const MODEL_STRENGTHS = [
  {
    title: "Small-Batch Classroom (Team Excellent)",
    badge: "Personal Mentorship",
    accent: "border-t-[#522871]",
    excelsAt: [
      "35–45 student cap so teachers know your weak chapters by name",
      "Same-day 1-on-1 doubt desk after lectures to prevent unresolved backlogs",
      "Both NTA CBT computer labs (for JEE) and OMR halls (for NEET) in Saketpuri, Patna",
      "Merit-based scholarships up to 100% via TE-MAT with transparent written fee terms",
    ],
    considerIf:
      "You want structured daily accountability, direct access to IITian & senior faculty, and small-group test analysis in Patna.",
  },
  {
    title: "Large National Coaching Chains",
    badge: "Pan-India Ecosystem",
    accent: "border-t-slate-500",
    excelsAt: [
      "Very large All-India test series sample size for national percentile benchmarking",
      "Standardized multi-city curriculum if your family relocates mid-year",
      "Multiple batch timings and large campus libraries in major hubs",
    ],
    considerIf:
      "You are highly self-motivated, comfortable in larger lecture halls, and primarily want a nationwide test-series peer pool.",
  },
  {
    title: "Online-Only & App Platforms",
    badge: "Flexible & Low Cost",
    accent: "border-t-indigo-500",
    excelsAt: [
      "Lowest upfront fee and zero daily commute time",
      "Replay recorded lectures for quick chapter revision at your own pace",
      "Useful as a supplementary reference alongside school or offline coaching",
    ],
    considerIf:
      "You have strong self-discipline, zero distraction at home, and don't need in-person OMR/CBT proctoring or daily teacher follow-up.",
  },
];

const COMPARE_FAQS = [
  {
    q: "How should I compare JEE and NEET coaching institutes in Patna before paying fees?",
    a: "Attend at least two free demo classes, ask for the written maximum batch size, verify which faculty member will actually teach your batch all year, inspect a sample test analysis report, and get the full fee and refund policy in writing.",
  },
  {
    q: "Is a smaller batch in Patna better than a large national coaching batch?",
    a: "For most Class 11, Class 12, and dropper students, a 35–45 student batch provides better daily accountability, faster doubt resolution, and fewer backlogs. Larger chains suit students who are already self-driven and mainly want a big national test pool.",
  },
  {
    q: "Can I attend a free demo class at Team Excellent before deciding?",
    a: "Yes. Students and parents can book a free demo class and visit our Saketpuri / Bajar Samiti campus in Patna (near NMCH) to inspect classrooms, review study material, and speak directly with faculty.",
  },
  {
    q: "How does the TE-MAT scholarship compare to other admission tests?",
    a: "TE-MAT (Team Excellent Mentorship & Admission Test) has free registration in both online and offline modes and awards up to 100% tuition fee waivers based on merit.",
  },
];

export default function CompareCoachingView() {
  return (
    <div className="bg-white text-zinc-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#F8F6FC] to-white border-b border-zinc-200 py-14 sm:py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-zinc-600 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-[#522871]">Home</Link>
            <span>/</span>
            <span className="text-[#522871] font-semibold">Compare Coaching in Patna</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/80 text-[#522871] text-xs font-semibold mb-4">
            <ClipboardCheck className="w-3.5 h-3.5" />
            2027 Decision Guide · Published by Team Excellent Career Institute, Patna
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E1B4B] tracking-tight leading-tight max-w-4xl">
            Compare JEE &amp; NEET Coaching Options in Patna
          </h1>

          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            Choosing between a focused Patna classroom like Team Excellent, a large national coaching chain, or an online-only app comes down to batch size, doubt access, test discipline, and transparent fees. Use this honest side-by-side breakdown to pick the format that fits your preparation style.
          </p>

          <p className="mt-3 text-xs text-zinc-500">
            Last updated: December 2026 · Affiliation disclosure: This guide is published by Team Excellent Career Institute (Saketpuri, Patna). Verify current batch sizes and fee policies directly with any institute you visit.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/admission"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white font-semibold text-sm transition-colors"
            >
              Book a Free Demo Class
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/scholarship"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-zinc-300 hover:border-[#522871] text-[#1E1B4B] font-semibold text-sm transition-colors"
            >
              Apply for TE-MAT Scholarship
            </Link>
            <a
              href="tel:+919942000371"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#522871] hover:underline"
            >
              <PhoneCall className="w-4 h-4" />
              +91 9942000371
            </a>
          </div>
        </div>
      </section>

      {/* Feature Matrix */}
      <InPageJumpLinks
        items={[
          { label: "Comparison Matrix", href: "#comparison-matrix" },
          { label: "Model Strengths", href: "#model-strengths" },
          { label: "Programs", href: "#programs" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />
      <section id="comparison-matrix" className="scroll-mt-24 py-14 sm:py-16 px-6 max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] tracking-tight">
            Side-by-Side Coaching Format Comparison
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-2xl">
            Evaluate the three main ways students in Patna prepare for IIT-JEE and NEET-UG.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-[#522871] text-white text-xs sm:text-sm">
                <th className="p-4 font-bold uppercase tracking-wider">Parameter</th>
                <th className="p-4 font-bold uppercase tracking-wider bg-white/10">Team Excellent (Patna)</th>
                <th className="p-4 font-bold uppercase tracking-wider">Large National Chains</th>
                <th className="p-4 font-bold uppercase tracking-wider">Online-Only Apps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-xs sm:text-sm">
              {COMPARISON_MATRIX.map((row) => (
                <tr key={row.parameter} className="hover:bg-zinc-50/70">
                  <td className="p-4 font-bold text-[#1E1B4B] align-top">{row.parameter}</td>
                  <td className="p-4 text-zinc-800 bg-purple-50/40 font-medium align-top">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#522871] shrink-0 mt-0.5" />
                      <span>{row.teamExcellent}</span>
                    </div>
                  </td>
                  <td className="p-4 text-zinc-600 align-top">{row.largeChain}</td>
                  <td className="p-4 text-zinc-600 align-top">{row.onlineApp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Balanced Strengths Breakdown */}
      <section id="model-strengths" className="scroll-mt-24 py-14 px-6 bg-[#F8F8FA] border-y border-zinc-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] tracking-tight">
              Where Each Preparation Model Excels
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-2xl">
              Every student learns differently. Here is an honest look at when each option works best.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {MODEL_STRENGTHS.map((model) => (
              <div
                key={model.title}
                className={`bg-white rounded-xl border border-zinc-200 border-t-4 ${model.accent} p-6 flex flex-col justify-between`}
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-zinc-100 text-zinc-700 mb-3">
                    {model.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[#1E1B4B] mb-4">{model.title}</h3>
                  <ul className="space-y-2.5 text-sm text-zinc-700 mb-6">
                    {model.excelsAt.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#522871] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-zinc-100 text-xs text-zinc-600 leading-relaxed">
                  <strong className="text-[#1E1B4B]">Choose this if:</strong> {model.considerIf}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Team Excellent Programs */}
      <section id="programs" className="scroll-mt-24 py-14 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-[#1E1B4B] mb-6">
          Explore Team Excellent Programs &amp; Verified Outcomes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "JEE Coaching in Patna",
              desc: "Class 11, 12 & Dropper IIT-JEE Main + Advanced batches.",
              href: "/best-jee-coaching-in-patna",
              icon: BookOpen,
            },
            {
              title: "NEET-UG Coaching in Patna",
              desc: "NCERT-first medical batches with weekly OMR mock tests.",
              href: "/best-neet-coaching-in-patna",
              icon: Award,
            },
            {
              title: "Foundation (Class 6–10)",
              desc: "Early Olympiad, NTSE & board science/math foundations.",
              href: "/class-6-to-10",
              icon: Users,
            },
            {
              title: "Verified Results",
              desc: "See IIT, NIT, IIIT & AIIMS/Medical selections from Patna.",
              href: "/result",
              icon: ClipboardCheck,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group p-5 rounded-xl border border-zinc-200 hover:border-[#522871] bg-white transition-colors flex flex-col justify-between"
              >
                <div>
                  <Icon className="w-5 h-5 text-[#522871] mb-3" />
                  <h3 className="font-bold text-base text-[#1E1B4B] group-hover:text-[#522871]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#522871]">
                  View details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FAQs (SSR-accessible native details) */}
      <section id="faqs" className="scroll-mt-24 py-14 px-6 bg-[#F8F8FA] border-t border-zinc-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-8">
            Frequently Asked Questions on Comparing Coaching in Patna
          </h2>
          <FaqSchema
            faqs={COMPARE_FAQS}
            title="Frequently Asked Questions on Comparing Coaching in Patna"
          />
          <div className="space-y-3">
            {COMPARE_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group bg-white border border-zinc-200 rounded-xl p-5 open:border-[#522871]/50"
              >
                <summary className="flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#1E1B4B] cursor-pointer list-none">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[#522871] shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#522871] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-200 mb-1">
                <MapPin className="w-3.5 h-3.5" />
                Saketpuri &amp; Bajar Samiti, Patna 800016
              </div>
              <h3 className="text-xl font-bold">Judge for Yourself in a Free Demo Class</h3>
              <p className="text-sm text-purple-100 mt-1">
                Meet our IITian &amp; senior faculty, inspect a sample test report, and get a written fee breakdown.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-[#522871] font-bold text-sm hover:bg-purple-50 transition-colors"
            >
              Visit or Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <InlineEnquirySection />
    </div>
  );
}

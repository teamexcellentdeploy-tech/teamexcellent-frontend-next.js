import Link from "next/link";
import {
  Monitor,
  Snowflake,
  Smartphone,
  Building2,
  Users,
  HelpCircle,
} from "lucide-react";

const features = [
  {
    id: 1,
    title: "Smart Classrooms",
    description:
      "Interactive digital boards and visual aids for physics derivations, organic mechanisms, and biology diagrams.",
    icon: <Monitor className="w-5 h-5 text-[#522871]" />,
  },
  {
    id: 2,
    title: "Air-Conditioned Rooms",
    description:
      "Quiet, temperature-controlled classrooms built for long study hours.",
    icon: <Snowflake className="w-5 h-5 text-zinc-700" />,
  },
  {
    id: 3,
    title: "Digital Student Portal",
    description: (
      <>
        Check mock test scores, rank trends, and report cards on our{" "}
        <Link
          href="/student-portal"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          Student Portal
        </Link>
        .
      </>
    ),
    icon: <Smartphone className="w-5 h-5 text-emerald-600" />,
  },
  {
    id: 5,
    title: "Hostel & Mess Support",
    description:
      "Verified hostel accommodation with mess facilities near our Saketpuri campus.",
    icon: <Building2 className="w-5 h-5 text-[#b72e2f]" />,
  },
  {
    id: 6,
    title: "1-on-1 Mentoring",
    description: (
      <>
        Personal academic counseling and exam planning. See our{" "}
        <Link
          href="/admission"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          Admission Process
        </Link>
        .
      </>
    ),
    icon: <Users className="w-5 h-5 text-[#522871]" />,
  },
  {
    id: 7,
    title: "Dedicated Doubt Desk",
    description: (
      <>
        Daily subject-wise doubt counters. Reach out anytime via our{" "}
        <Link
          href="/contact"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          Contact Page
        </Link>
        .
      </>
    ),
    icon: <HelpCircle className="w-5 h-5 text-zinc-700" />,
  },
];

export default function Features() {
  return (
    <section className="w-full bg-white py-20 px-6 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
              Campus Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mt-2 tracking-tight">
              Facilities &amp;{" "}
              <span className="font-serif italic text-[#522871]">Support</span>
            </h2>
          </div>
          <p className="text-zinc-600 text-sm sm:text-base max-w-md">
            Practical academic infrastructure designed for focused daily
            preparation in Patna.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="p-6 bg-[#F8F8FA] rounded-xl border border-zinc-200 flex flex-col"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-zinc-200 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-zinc-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

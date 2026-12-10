import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  HelpCircle,
  TrendingUp,
  Users,
  Layers,
  Trophy,
  Compass,
  Heart,
  MapPin,
  Laptop,
} from "lucide-react";

const advantages = [
  {
    icon: <Laptop className="w-5 h-5 text-[#522871]" />,
    title: "Student Performance Portal",
    description: (
      <>
        Check mock test marks, rank cards, and subject breakdowns in the{" "}
        <Link
          href="/student-portal"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          Student Portal
        </Link>{" "}
        using your Roll Number.
      </>
    ),
  },
  {
    icon: <GraduationCap className="w-5 h-5 text-[#522871]" />,
    title: "IITian & Medical Faculty",
    description: (
      <>
        Permanent subject specialists teaching{" "}
        <Link
          href="/iit-jee-coaching-in-patna"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          IIT-JEE
        </Link>{" "}
        and{" "}
        <Link
          href="/neet-coaching-in-patna"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          NEET UG
        </Link>{" "}
        batches in Patna.
      </>
    ),
  },
  {
    icon: <BookOpen className="w-5 h-5 text-[#b72e2f]" />,
    title: "Printed Modules & DPPs",
    description:
      "Topic-wise lecture modules, Daily Practice Problems, and 15-year PYQ workbooks aligned with NTA syllabi.",
  },
  {
    icon: <ClipboardCheck className="w-5 h-5 text-[#522871]" />,
    title: "Weekly CBT & OMR Tests",
    description: (
      <>
        Simulated exam-hall testing paired with our{" "}
        <Link
          href="/rank-predictor"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          JEE/NEET Rank Predictor
        </Link>
        .
      </>
    ),
  },
  {
    icon: <HelpCircle className="w-5 h-5 text-emerald-600" />,
    title: "Daily Doubt Counters",
    description:
      "Scheduled 1-on-1 faculty doubt sessions after class so backlogs do not pile up.",
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-zinc-700" />,
    title: "Individual Progress Logs",
    description:
      "Regular attendance and test-score updates shared directly with parents.",
  },
  {
    icon: <Users className="w-5 h-5 text-[#522871]" />,
    title: "Focused Batch Sizes",
    description:
      "Controlled classroom strength so teachers know every student by name and performance.",
  },
  {
    icon: <Layers className="w-5 h-5 text-zinc-700" />,
    title: "Early Foundation (6–10)",
    description: (
      <>
        Dedicated{" "}
        <Link
          href="/class-6-to-10"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          Classes 6–10 Foundation
        </Link>{" "}
        tracks for school boards, NTSE, and Olympiads.
      </>
    ),
  },
  {
    icon: <Trophy className="w-5 h-5 text-[#b72e2f]" />,
    title: "Documented Selections",
    description: (
      <>
        Consistent selections across IITs, NITs, and medical colleges. View{" "}
        <Link
          href="/result"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          Exam Results
        </Link>
        .
      </>
    ),
  },
  {
    icon: <Compass className="w-5 h-5 text-zinc-700" />,
    title: "Academic Counseling",
    description: (
      <>
        Exam strategy and college selection guidance. Review our{" "}
        <Link
          href="/admission"
          className="text-[#522871] font-semibold underline underline-offset-2"
        >
          Admission Process
        </Link>
        .
      </>
    ),
  },
  {
    icon: <Heart className="w-5 h-5 text-[#b72e2f]" />,
    title: "Parent-Teacher Reviews",
    description:
      "Periodic review meetings to align home study routines with classroom targets.",
  },
  {
    icon: <MapPin className="w-5 h-5 text-[#522871]" />,
    title: "Saketpuri, Patna Campus",
    description:
      "Accessible location near NMCH College and Bajar Samiti with nearby library and hostel support.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="w-full bg-[#F8F8FA] py-20 px-6 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
              Academic Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mt-2 tracking-tight">
              Why Students Choose{" "}
              <span className="font-serif italic text-[#522871]">
                Team Excellent
              </span>
            </h2>
          </div>
          <p className="text-zinc-600 text-sm sm:text-base max-w-md">
            Twelve practical pillars of our classroom system in Patna.{" "}
            <Link
              href="/about"
              className="font-semibold text-[#522871] underline underline-offset-4"
            >
              Read about our institute
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {advantages.map((adv, index) => (
            <div
              key={index}
              className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col h-full hover:border-zinc-300 transition-colors"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#F8F8FA] border border-zinc-200 mb-4">
                {adv.icon}
              </div>
              <h3 className="font-bold text-zinc-900 text-base mb-2">
                {adv.title}
              </h3>
              <p className="text-zinc-600 text-sm leading-relaxed flex-grow">
                {adv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

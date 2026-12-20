import Link from "next/link";
import Image from "next/image";
import {
  Target,
  Compass,
  Award,
  BookOpen,
  Users,
  CheckCircle2,
  ArrowRight,
  Building2,
  Laptop,
  ChevronDown,
} from "lucide-react";
import RotatingText from "@/components/RotatingText";
import FaqSchema from "@/components/seo/FaqSchema";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import about1 from "@/assets/About_1.webp";
import about2 from "@/assets/About_2.webp";
import about3 from "@/assets/About_3.webp";
import about4 from "@/assets/About_4.webp";
import directorPhoto from "@/assets/DirectorPhoto.webp";

const ABOUT_STATS = [
  { value: "Est. 2014", label: "Patna Academic Heritage" },
  { value: "12+ Years", label: "Classroom Teaching Record" },
  { value: "10,000+", label: "Students Mentored" },
  { value: "2,500+", label: "IIT, NIT, IIIT & Medical Selections" },
];

const PROGRAMS_SUMMARY = [
  {
    title: "IIT-JEE (Main & Advanced)",
    classes: "Class 11, Class 12 & Droppers",
    focus: "Concept depth, multi-concept problem solving, and NTA CBT mock tests.",
    href: "/iit-jee-coaching-in-patna",
    accent: "text-[#522871]",
  },
  {
    title: "NEET-UG Medical",
    classes: "Class 11, Class 12 & Repeaters",
    focus: "Line-by-line NCERT Biology & Chemistry mastery with weekly OMR drills.",
    href: "/neet-coaching-in-patna",
    accent: "text-[#b72e2f]",
  },
  {
    title: "Foundation Wing",
    classes: "Classes 6, 7, 8, 9 & 10",
    focus: "School board excellence alongside early Olympiad and NTSE preparation.",
    href: "/class-6-to-10",
    accent: "text-[#1D4ED8]",
  },
];

export const ABOUT_FAQS = [
  {
    q: "Where is Team Excellent Career Institute located in Patna?",
    a: "Our main classroom campus is located near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar 800016.",
  },
  {
    q: "Who leads the academic curriculum at Team Excellent?",
    a: "The institute is led by Albert Newwel (M.Tech, IIT-BHU, Varanasi), backed by a permanent team of IIT, NIT, and medical college educators.",
  },
  {
    q: "How is Team Excellent different from large crowd batches?",
    a: "Every classroom batch maintains direct student-faculty access, daily lecture-aligned practice sheets (DPPs), 1-on-1 doubt desks, and regular parent progress updates.",
  },
  {
    q: "Can students apply for fee scholarships before joining?",
    a: "Yes. Students can appear in the TE-MAT Scholarship Test to qualify for up to 100% tuition fee waivers based on merit.",
  },
];

export default function AboutContent() {
  return (
    <>
    <section className="w-full bg-white pt-32 lg:pt-36 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero Intro */}
        <span className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-[#F8F8FA] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700">
          Patna, Bihar · Est. 2014
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] mt-3 mb-6 tracking-tight">
          About{" "}
          <RotatingText
            texts={[
              "Team Excellent",
              "IIT-JEE Coaching Patna",
              "NEET-UG Coaching Patna",
              "Saketpuri Campus",
            ]}
            effect="slide"
            direction="up"
            highlight={true}
            highlightColor="#522871"
            staggerFrom="last"
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
            rotationInterval={2200}
          />
        </h1>

        <div className="mb-6">
          <InPageJumpLinks
            items={[
              { label: "Director Message", href: "#director-message" },
              { label: "Our Mission", href: "#mission" },
              { label: "Courses & Facilities", href: "#facilities" },
              { label: "4 Academic Pillars", href: "#academic-pillars" },
              { label: "Enquiry Form", href: "#enquiry-form" },
              { label: "FAQs", href: "#faqs" },
            ]}
          />
        </div>

        <p className="text-zinc-700 leading-relaxed text-base sm:text-lg max-w-4xl">
          Team Excellent Career Institute is a classroom coaching center in
          Saketpuri, Patna, preparing students for{" "}
          <Link
            href="/iit-jee-coaching-in-patna"
            className="font-semibold text-[#522871] underline underline-offset-4"
          >
            IIT-JEE Main &amp; Advanced
          </Link>
          ,{" "}
          <Link
            href="/neet-coaching-in-patna"
            className="font-semibold text-[#b72e2f] underline underline-offset-4"
          >
            NEET UG Medical
          </Link>
          , and{" "}
          <Link
            href="/class-6-to-10"
            className="font-semibold text-[#1D4ED8] underline underline-offset-4"
          >
            Class 6 to 10 Foundations
          </Link>
          . Founded with the goal of delivering national-level exam preparation
          within Bihar, our classrooms pair structured theory with daily
          problem-solving and transparent score reporting.
        </p>

        {/* Institutional Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-5"
            >
              <div className="text-2xl sm:text-3xl font-bold text-[#1E1B4B]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-zinc-700 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Director Message & Story */}
        <div className="mt-14 bg-[#F8F8FA] border border-zinc-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/4.3] w-full max-w-xs mx-auto rounded-xl overflow-hidden border border-zinc-200 bg-white">
              <Image
                src={directorPhoto}
                alt="Albert Newwel - Director, Team Excellent Career Institute Patna"
                fill
                sizes="(max-width: 1024px) 320px, 280px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
              Academic Leadership
            </span>
            <h2 id="director-message" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] tracking-tight scroll-mt-24">
              Why We Built Team Excellent in Patna
            </h2>
            <p className="text-zinc-700 text-sm sm:text-base leading-relaxed">
              For years, students across Bihar felt forced to relocate to
              distant coaching hubs just to access disciplined Physics,
              Chemistry, Mathematics, and Biology instruction. We established
              our Saketpuri campus so families in Patna and neighboring
              districts get IITian and medical faculty mentorship right here at
              home.
            </p>
            <p className="text-zinc-700 text-sm sm:text-base leading-relaxed">
              Instead of oversized lecture halls where doubts go unanswered, we
              focus on daily practice monitoring, error analysis after every
              weekly CBT or OMR test, and honest feedback to both students and
              parents.
            </p>
            <div className="pt-3 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-bold text-base text-[#1E1B4B]">
                  Albert Newwel
                </p>
                <p className="text-xs sm:text-sm text-zinc-700">
                  Founder &amp; Director · M.Tech, IIT-BHU, Varanasi (12+ Years
                  Teaching)
                </p>
              </div>
              <Link
                href="/result"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#522871] hover:underline"
              >
                View Verified Selections
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mission & Classroom Philosophy */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="p-7 bg-white rounded-xl border border-zinc-200">
            <div className="w-10 h-10 rounded-lg bg-[#F8F8FA] border border-zinc-200 flex items-center justify-center mb-4">
              <Target className="w-5 h-5 text-[#522871]" />
            </div>
            <h2 id="mission" className="text-xl font-bold text-[#1E1B4B] mb-3 scroll-mt-24">
              Our Mission
            </h2>
            <p className="text-zinc-700 text-sm sm:text-base leading-relaxed">
              Provide disciplined classroom instruction, conceptual clarity, and
              consistent testing so students from Bihar compete confidently at
              the national level in{" "}
              <Link
                href="/iit-jee-coaching-in-patna"
                className="text-[#522871] font-semibold underline underline-offset-2"
              >
                JEE
              </Link>{" "}
              and{" "}
              <Link
                href="/neet-coaching-in-patna"
                className="text-[#b72e2f] font-semibold underline underline-offset-2"
              >
                NEET
              </Link>
              .
            </p>
          </div>

          <div className="p-7 bg-white rounded-xl border border-zinc-200">
            <div className="w-10 h-10 rounded-lg bg-[#F8F8FA] border border-zinc-200 flex items-center justify-center mb-4">
              <Compass className="w-5 h-5 text-[#b72e2f]" />
            </div>
            <h2 className="text-xl font-bold text-[#1E1B4B] mb-3">
              How We Teach Differently
            </h2>
            <ul className="space-y-2 text-sm text-zinc-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Concept-first classroom teaching starting from NCERT basics
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Daily Practice Problems (DPPs) checked and discussed regularly
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Transparent digital scorecards for parents on our Student
                  Portal
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Campus Facilities & Programs */}
        <div className="mt-16">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-700">
              Academic Wings
            </span>
            <h2 id="facilities" className="text-3xl font-bold text-[#1E1B4B] mt-1 scroll-mt-24">
              Courses &amp; Campus Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {PROGRAMS_SUMMARY.map((prog) => (
              <div
                key={prog.title}
                className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${prog.accent}`}
                  >
                    {prog.classes}
                  </span>
                  <h3 className="text-lg font-bold text-[#1E1B4B] mt-1.5 mb-2">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {prog.focus}
                  </p>
                </div>
                <Link
                  href={prog.href}
                  className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold ${prog.accent} hover:underline`}
                >
                  Explore Program
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl border border-zinc-200 bg-white flex items-start gap-3.5">
              <Laptop className="w-5 h-5 text-[#522871] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#1E1B4B]">
                  NTA CBT Testing Lab
                </h3>
                <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                  Simulated computer-based test environment matching real JEE
                  Main exam navigation and timing.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-zinc-200 bg-white flex items-start gap-3.5">
              <BookOpen className="w-5 h-5 text-[#b72e2f] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#1E1B4B]">
                  1-on-1 Doubt Counters
                </h3>
                <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                  Dedicated faculty hours outside class for clearing backlog
                  chapters and tricky numericals.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-zinc-200 bg-white flex items-start gap-3.5">
              <Building2 className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#1E1B4B]">
                  Saketpuri Campus Support
                </h3>
                <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                  Accessible Bajar Samiti location near NMCH College with boys
                  and girls hostel guidance nearby.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Gallery */}
        <div className="mt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-700 inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#522871]" /> Recognition
              </span>
              <h2 className="text-3xl font-bold text-[#1E1B4B] mt-1">
                Campus &amp; Recognition
              </h2>
            </div>
            <p className="text-zinc-700 text-sm max-w-md">
              Read faculty guides in our{" "}
              <Link
                href="/blogs"
                className="font-semibold text-[#522871] underline underline-offset-2"
              >
                Blogs &amp; Articles
              </Link>{" "}
              or browse our{" "}
              <Link
                href="/result"
                className="font-semibold text-[#522871] underline underline-offset-2"
              >
                Toppers List
              </Link>
              .
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                src: about1,
                alt: "Team Excellent Career Institute classroom and facilities",
              },
              {
                src: about2,
                alt: "Team Excellent student award ceremony",
              },
              {
                src: about3,
                alt: "Team Excellent Career Institute campus session",
              },
              {
                src: about4,
                alt: "Team Excellent coaching institute recognition in Patna",
              },
            ].map((img, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={270}
                  height={180}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Academic Pillars */}
        <div className="mt-16">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-700">
              Methodology
            </span>
            <h2 id="academic-pillars" className="text-3xl font-bold text-[#1E1B4B] mt-1 scroll-mt-24">
              Four Academic Pillars
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: "01",
                title: "Expert Faculty Team",
                desc: "Educators from IITs, NITs, and medical colleges teach all core batches directly.",
              },
              {
                num: "02",
                title: "Structured Study Material",
                desc: "Printed modules, DPPs, NCERT line-by-line notes, and 15-year chapterwise question banks.",
              },
              {
                num: "03",
                title: "CBT Mock Test Analytics",
                desc: (
                  <>
                    NTA-pattern computer-based testing with detailed scorecards
                    on our{" "}
                    <Link
                      href="/student-portal"
                      className="text-[#522871] font-semibold underline underline-offset-2"
                    >
                      Student Portal
                    </Link>
                    .
                  </>
                ),
              },
              {
                num: "04",
                title: "Personal Mentorship",
                desc: "1-on-1 doubt clearing, study planning, and direct parent-teacher updates.",
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                className="bg-[#F8F8FA] border border-zinc-200 rounded-xl p-6"
              >
                <span className="text-xs font-bold text-[#522871] tabular-nums">
                  {pillar.num}
                </span>
                <h3 className="text-lg font-bold text-[#1E1B4B] mt-2 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-zinc-700 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs + Admission CTA */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#F8F8FA] rounded-2xl border border-zinc-200 p-6 sm:p-7">
            <h2 id="faqs" className="text-xl font-bold text-[#1E1B4B] mb-4 scroll-mt-24">
              Common Questions About Team Excellent
            </h2>
            <FaqSchema
              faqs={ABOUT_FAQS}
              title="Common Questions About Team Excellent"
            />
            <div className="divide-y divide-zinc-200">
              {ABOUT_FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group py-3.5 first:pt-0 last:pb-0"
                >
                  <summary className="flex items-start justify-between gap-3 cursor-pointer list-none text-sm font-semibold text-[#1E1B4B] hover:text-[#522871]">
                    <span>{item.q}</span>
                    <ChevronDown className="w-4 h-4 shrink-0 mt-0.5 text-zinc-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-xs sm:text-sm text-zinc-700 mt-2 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#522871] rounded-2xl p-7 text-white flex flex-col justify-between border border-[#431F5E]">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-200 mb-3">
                <Users className="w-4 h-4" />
                <span>Admissions Open 2026–27</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">
                Visit Our Patna Campus
              </h2>
              <p className="text-purple-100 text-sm leading-relaxed mb-6">
                Meet our faculty counselors, review sample study modules, or
                register for the TE-MAT scholarship exam.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admission"
                className="px-5 py-2.5 bg-white hover:bg-purple-50 text-[#522871] font-semibold rounded-lg text-sm transition-colors inline-flex items-center gap-2"
              >
                Admission Details
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold rounded-lg text-sm transition-colors"
              >
                Contact Campus
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <InlineEnquirySection />
    </>
  );
}

import Link from "next/link";
import ProgramHero from "@/components/ProgramHero";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollModalButton from "@/components/EnrollModalButton";
import TrustedSection from "@/components/TrustedSection";
import Testimonials from "@/components/Testimonials";
import ExploreLinks from "@/components/ExploreLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import FAQSection from "@/components/FAQSection";
import StudyMaterialSection from "@/components/StudyMaterialSection";
import { NEET_DROPPER_FAQS } from "@/lib/neetDropperFaqs";
import {
  GraduationCap,
  CheckCircle2,
  Calendar,
  BookOpen,
  Target,
  Stethoscope,
  Atom,
  FlaskConical,
  ArrowRight,
  ExternalLink,
  MapPin,
} from "lucide-react";

const AT_A_GLANCE = [
  { label: "Program Name", value: "1-Year NEET-UG Dropper / Repeater Batch" },
  { label: "Eligibility", value: "Class 12 Passout Students Targeting NEET-UG" },
  { label: "Subjects Covered", value: "Physics, Chemistry & Biology (Botany + Zoology)" },
  { label: "Batch Size", value: "35–45 Students per Classroom Batch" },
  { label: "Schedule", value: "5–6 Days/Week · 5–6 Hours Daily Classroom + Doubt Desk" },
  { label: "Testing Pattern", value: "Weekly Chapter Tests + 50+ Pen-Paper OMR Mock Tests" },
  { label: "Scholarship", value: "Up to 100% Tuition Waiver via TE-MAT" },
  { label: "Patna Campus", value: "Saketpuri & Bajar Samiti (near NMCH), Patna 800016" },
];

const REPEATER_FIXES = [
  {
    title: "1. Rebuild Weak Class 11 Fundamentals Early",
    desc: "Most repeaters lose marks on Class 11 Mechanics, Thermodynamics, Equilibrium, and Plant Physiology. We start by diagnosing your last NEET scorecard and fixing Class 11 gaps alongside Class 12 revision.",
  },
  {
    title: "2. Control Negative Marking & OMR Errors",
    desc: "Dropping from a borderline score to a government medical seat often comes down to cutting 10–15 avoidable negative marks. Weekly pen-and-paper OMR tests train pacing, question selection, and error-free bubbling.",
  },
  {
    title: "3. Line-by-Line NCERT Mastery for 340+ in Biology",
    desc: "Biology carries half of the NEET-UG paper. Classes cover every NCERT diagram, summary table, statement-based question, and assertion-reason pattern systematically.",
  },
  {
    title: "4. Daily 1-on-1 Doubt Desk for Physics & Chemistry",
    desc: "Repeaters sit with subject faculty the same day to inspect their attempted steps and fix calculation or formula errors before the next chapter starts.",
  },
];

const SUBJECT_STRATEGY = [
  {
    subject: "Biology (Botany & Zoology)",
    icon: Stethoscope,
    focus: "100% NCERT Line-by-Line + Statement & Assertion-Reason Drills",
    points: [
      "Active-recall notes covering NCERT text, diagrams, examples, and summary boxes",
      "Daily MCQ sheets targeting statement I/II and match-the-following formats",
      "Timed 90-question Biology drills to finish Biology in 45–50 minutes on exam day",
    ],
  },
  {
    subject: "Chemistry (Physical, Organic & Inorganic)",
    icon: FlaskConical,
    focus: "Mechanism Clarity, NCERT Inorganic Tables & Formula Speed",
    points: [
      "Physical Chemistry numerical drills with approximation and unit-check habits",
      "Organic reaction mechanism flowcharts and named-reaction revision sheets",
      "Inorganic Chemistry NCERT trends, exceptions, and coordination compounds",
    ],
  },
  {
    subject: "Physics for Medical Aspirants",
    icon: Atom,
    focus: "Concept-First Numerical Shortcuts & Graphical Problem Solving",
    points: [
      "Step-by-step breakdown of Mechanics, Electrostatics, Optics, and Modern Physics",
      "High-yield formula sheets and dimensional analysis checks to avoid silly errors",
      "Dedicated Physics doubt counter so bio-stream students never fall behind",
    ],
  },
];

export default function NeetDroppersView() {
  return (
    <>
      <Navbar />

      <ProgramHero
        eyebrow="NEET-UG Repeater Batch · Class 12 Passout"
        headingLine1="NEET Dropper Coaching"
        headingLine2="in Patna"
        subtitle="Focused 1-year offline repeater batch in Saketpuri, Patna covering Class 11 & 12 NCERT Physics, Chemistry, and Biology with daily doubt desks and 50+ OMR mock tests."
        accent="plum"
        defaultSlide="neet"
        enrollCourse="NEET Droppers"
      />

      {/* Front-Loaded Answer Block & Editorial Metadata (GEO / E-E-A-T) */}
      <section className="bg-white border-b border-zinc-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-600 mb-4">
            <span className="font-semibold text-[#522871]">
              Reviewed by Team Excellent NEET Academic Faculty
            </span>
            <span>·</span>
            <span>Last updated: December 2026</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#522871]" />
              Saketpuri &amp; Bajar Samiti, Patna 800016
            </span>
          </div>

          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            Team Excellent Career Institute runs a 1-year NEET-UG dropper and repeater batch in Patna for Class 12 passout students. With no school or board exams on your schedule, the batch rebuilds Class 11 and Class 12 NCERT concepts in classrooms capped at 35 to 45 students, pairs daily lectures with practice sheets and a same-day 1-on-1 doubt desk, and builds exam pacing through 50+ pen-and-paper OMR mock tests.
          </p>

          <nav
            aria-label="Page sections"
            className="mt-6 pt-5 border-t border-zinc-200 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold"
          >
            <a
              href="#batch-overview"
              className="px-3.5 py-2 rounded-lg bg-[#F4F2F8] text-[#522871] hover:bg-[#522871] hover:text-white transition-colors"
            >
              Batch Overview
            </a>
            <a
              href="#repeater-plan"
              className="px-3.5 py-2 rounded-lg bg-[#F4F2F8] text-[#522871] hover:bg-[#522871] hover:text-white transition-colors"
            >
              Score-Jump Plan
            </a>
            <a
              href="#subject-strategy"
              className="px-3.5 py-2 rounded-lg bg-[#F4F2F8] text-[#522871] hover:bg-[#522871] hover:text-white transition-colors"
            >
              Subject Strategy
            </a>
            <a
              href="#counselling-links"
              className="px-3.5 py-2 rounded-lg bg-[#F4F2F8] text-[#522871] hover:bg-[#522871] hover:text-white transition-colors"
            >
              Official Portals
            </a>
            <a
              href="#enquiry-form"
              className="px-3.5 py-2 rounded-lg bg-[#F4F2F8] text-[#522871] hover:bg-[#522871] hover:text-white transition-colors"
            >
              Enquiry Form
            </a>
            <a
              href="#faqs"
              className="px-3.5 py-2 rounded-lg bg-[#F4F2F8] text-[#522871] hover:bg-[#522871] hover:text-white transition-colors"
            >
              FAQs
            </a>
            <Link
              href="/compare-jee-neet-coaching-patna"
              className="ml-auto text-[#522871] hover:underline inline-flex items-center gap-1 py-2"
            >
              Compare Patna Coaching <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </nav>
        </div>
      </section>

      <StudentShowcaseSection
        variant="avatar-wall"
        category="neet"
        title="NEET-UG Selections from Team Excellent Patna"
        limit={8}
      />

      <main className="bg-[#F8F8FA] pt-14 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Course Features & Batch Information */}
          <div id="batch-overview" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-zinc-200 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1E1B4B] mb-6 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-[#522871]" />
                What the NEET Dropper Batch Includes
              </h2>
              <ul className="space-y-4">
                {[
                  "Complete Class 11 & 12 NCERT coverage across Physics, Chemistry & Biology (Botany + Zoology).",
                  "50+ pen-and-paper OMR mock tests mirroring official NTA NEET-UG exam timing and negative marking.",
                  "Daily Practice Problems (DPPs) and printed NCERT-aligned modules with PYQ workbooks.",
                  "Dedicated post-test error analysis to turn borderline scores into government medical college ranks.",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-zinc-700 text-sm leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-zinc-200 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[#1E1B4B] mb-6 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-[#522871]" />
                  Batch Schedule &amp; Details
                </h2>
                <div className="space-y-3 text-sm text-zinc-700 mb-6">
                  <p className="flex justify-between py-2 border-b border-zinc-100">
                    <strong className="text-[#1E1B4B]">Course Duration:</strong>
                    <span>1 Year Intensive Program</span>
                  </p>
                  <p className="flex justify-between py-2 border-b border-zinc-100">
                    <strong className="text-[#1E1B4B]">Class Frequency:</strong>
                    <span>5 to 6 Days a Week</span>
                  </p>
                  <p className="flex justify-between py-2 border-b border-zinc-100">
                    <strong className="text-[#1E1B4B]">Daily Classroom Hours:</strong>
                    <span>5 to 6 Hours + Daily Doubt Desk</span>
                  </p>
                  <p className="flex justify-between py-2 border-b border-zinc-100">
                    <strong className="text-[#1E1B4B]">Batch Cap:</strong>
                    <span>35–45 Students per Classroom</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <EnrollModalButton
                  label="Book Free Demo & Get Fees"
                  initialCourse="NEET Droppers Batch"
                  className="flex-1 py-3 px-4 bg-[#522871] hover:bg-[#3f1d58] text-white font-bold rounded-xl text-sm transition-colors cursor-pointer"
                />
                <a
                  href="tel:+919942000371"
                  className="py-3 px-4 rounded-xl border border-zinc-300 hover:border-[#522871] text-[#1E1B4B] font-semibold text-sm text-center transition-colors"
                >
                  Call +91 9942000371
                </a>
              </div>
            </div>
          </div>

          {/* At a Glance Fact Table */}
          <section className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
            <div className="p-6 sm:p-8 border-b border-zinc-200">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B]">
                NEET Dropper Batch in Patna at a Glance
              </h2>
              <p className="text-sm text-zinc-600 mt-1.5">
                Key classroom, testing, and campus facts for repeaters evaluating coaching in Patna.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <tbody className="divide-y divide-zinc-200">
                  {AT_A_GLANCE.map((row) => (
                    <tr key={row.label} className="hover:bg-zinc-50/70">
                      <th scope="row" className="py-3.5 px-4 sm:px-6 font-semibold text-[#1E1B4B] w-2/5 sm:w-1/3 bg-[#F8F8FA]">
                        {row.label}
                      </th>
                      <td className="py-3.5 px-4 sm:px-6 text-zinc-700">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* How Repeaters Fix Score Plateaus */}
          <section id="repeater-plan" className="scroll-mt-24">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#522871]">
                Repeater Turnaround Plan
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-2">
                How Repeaters Turn Borderline Scores Into Government Seats
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 mt-2">
                A drop year raises your rank when you change how you practice, test under OMR conditions, and review mistakes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REPEATER_FIXES.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm"
                >
                  <h3 className="text-lg font-bold text-[#1E1B4B] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Subject-Wise Strategy */}
          <section id="subject-strategy" className="scroll-mt-24">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#522871]">
                Subject-Wise Curriculum
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-2">
                Physics, Chemistry &amp; Biology Strategy for NEET Droppers
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SUBJECT_STRATEGY.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.subject}
                    className="bg-white rounded-xl border border-zinc-200 border-t-4 border-t-[#522871] p-6 flex flex-col"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className="w-5 h-5 text-[#522871]" />
                      <h3 className="font-bold text-lg text-[#1E1B4B]">
                        {item.subject}
                      </h3>
                    </div>
                    <p className="text-xs font-semibold text-[#522871] mb-4">
                      {item.focus}
                    </p>
                    <ul className="space-y-2.5 text-sm text-zinc-600">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#522871] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Official Exam & Counselling References + Internal Tools */}
          <section id="counselling-links" className="scroll-mt-24 bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#522871]">
                  <Target className="w-4 h-4" />
                  Official Exam &amp; Bihar Counselling Resources
                </div>
                <h2 className="text-2xl font-bold text-[#1E1B4B]">
                  Plan Your Target Score with Official NEET-UG Portals
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Always verify current-year NEET-UG syllabus updates, exam dates, and medical seat counselling rules directly on official government portals:
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-xs sm:text-sm">
                  <a
                    href="https://neet.nta.nic.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 hover:border-[#522871] text-[#1E1B4B] font-medium"
                  >
                    NTA NEET-UG Official <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://mcc.nic.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 hover:border-[#522871] text-[#1E1B4B] font-medium"
                  >
                    MCC AIQ Counselling <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://bceceboard.bihar.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 hover:border-[#522871] text-[#1E1B4B] font-medium"
                  >
                    BCECEB Bihar UGMAC <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F8F8FA] rounded-xl border border-zinc-200 p-5 space-y-3">
                <h3 className="font-bold text-base text-[#1E1B4B] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#522871]" />
                  Related NEET Programs &amp; Tools
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/neet-coaching-in-patna" className="text-[#522871] font-medium hover:underline">
                      2-Year NEET Coaching (Class 11) →
                    </Link>
                  </li>
                  <li>
                    <Link href="/neet-class-12-in-patna" className="text-[#522871] font-medium hover:underline">
                      1-Year NEET &amp; Class 12 Board Batch →
                    </Link>
                  </li>
                  <li>
                    <Link href="/rank-predictor" className="text-[#522871] font-medium hover:underline">
                      NEET Marks vs Rank Predictor →
                    </Link>
                  </li>
                  <li>
                    <Link href="/college-predictor" className="text-[#522871] font-medium hover:underline">
                      MBBS / Medical College Predictor →
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare-jee-neet-coaching-patna" className="text-[#522871] font-medium hover:underline">
                      Compare Coaching Formats in Patna →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <StudyMaterialSection
          type="neet"
          title="NEET Dropper Study Material & 50+ OMR Test Series"
        />
        <TrustedSection />
        <Testimonials />
        <InlineEnquirySection defaultCourse="Class 12 Pass (for Medical)" />
        <FAQSection faqs={NEET_DROPPER_FAQS} />
        <ExploreLinks />
      </main>

      <Footer />
    </>
  );
}

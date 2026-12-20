import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";
import StudyMaterialSection from "@/components/StudyMaterialSection";
import TrustedSection from "@/components/TrustedSection";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import ExploreLinks from "@/components/ExploreLinks";
import EnrollModalButton from "@/components/EnrollModalButton";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import { MEDICAL_COACHING_FAQS } from "@/lib/medicalCoachingFaqs";
import {
  Stethoscope,
  CheckCircle2,
  ArrowRight,
  MapPin,
  BookOpen,
  ClipboardCheck,
  Building2,
  ExternalLink,
  Users,
  PhoneCall,
} from "lucide-react";

const AT_A_GLANCE = [
  { label: "Primary Exam", value: "NTA NEET-UG (MBBS, BDS, AYUSH & AIIMS/JIPMER)" },
  { label: "Subjects Covered", value: "Biology (Botany + Zoology), Chemistry & Physics" },
  { label: "Programs Offered", value: "Class 11 (2-Year), Class 12 (1-Year), Dropper (1-Year)" },
  { label: "Batch Size", value: "35–45 Students per Classroom Batch" },
  { label: "Testing Mode", value: "Weekly Pen-and-Paper OMR Mock Tests + Mistake Analysis" },
  { label: "Doubt Support", value: "Daily 1-on-1 In-Person Faculty Doubt Desk" },
  { label: "Scholarship", value: "Up to 100% Tuition Waiver via TE-MAT" },
  { label: "Campus Location", value: "Saketpuri & Bajar Samiti (near NMCH), Patna 800016" },
];

const MBBS_PATH_STEPS = [
  {
    step: "01",
    title: "Master Class 11 & 12 NCERT",
    desc: "Over 95% of NEET-UG Biology and Chemistry questions map directly to NCERT text, diagrams, and summary tables. Build Physics numerical accuracy alongside.",
  },
  {
    step: "02",
    title: "Qualify NTA NEET-UG",
    desc: "Appear for the 720-mark pen-and-paper OMR exam (Physics, Chemistry, Botany, Zoology) conducted by the National Testing Agency.",
  },
  {
    step: "03",
    title: "MCC 15% AIQ & AIIMS Counselling",
    desc: "Apply through mcc.nic.in for AIIMS (including AIIMS Patna), JIPMER, central universities, and 15% All India Quota government medical seats.",
  },
  {
    step: "04",
    title: "BCECEB Bihar 85% State Quota",
    desc: "Bihar domicile candidates apply via bceceboard.bihar.gov.in (UGMAC) for 85% state-quota MBBS/BDS seats across PMCH, IGIMS, NMCH, DMCH, and GMCs.",
  },
];

const BIHAR_COLLEGES = [
  {
    name: "AIIMS Patna",
    quota: "100% MCC All India Quota",
    city: "Phulwari Sharif, Patna",
  },
  {
    name: "Patna Medical College & Hospital (PMCH)",
    quota: "15% MCC AIQ + 85% Bihar UGMAC",
    city: "Ashok Rajpath, Patna",
  },
  {
    name: "Indira Gandhi Institute of Medical Sciences (IGIMS)",
    quota: "15% MCC AIQ + 85% Bihar UGMAC",
    city: "Sheikhpura, Patna",
  },
  {
    name: "Nalanda Medical College & Hospital (NMCH)",
    quota: "15% MCC AIQ + 85% Bihar UGMAC",
    city: "Kankarbagh / Agamkuan, Patna",
  },
  {
    name: "Darbhanga Medical College (DMCH)",
    quota: "15% MCC AIQ + 85% Bihar UGMAC",
    city: "Laheriasarai, Darbhanga",
  },
  {
    name: "Bihar Government Medical Colleges (GMCs)",
    quota: "15% MCC AIQ + 85% Bihar UGMAC",
    city: "Bettiah, Madhepura, Purnea, Gaya, Bhagalpur & Muzaffarpur",
  },
];

const MEDICAL_BATCHES = [
  {
    badge: "2-Year Classroom",
    title: "Class 11 Medical Foundation",
    who: "Students moving from Class 10 to Class 11",
    desc: "Covers Class 11 and Class 12 NCERT Biology, Chemistry, and Physics at a steady pace with weekly unit tests and early OMR habits.",
    href: "/neet-coaching-in-patna",
  },
  {
    badge: "1-Year Board + NEET",
    title: "Class 12 Target Medical Batch",
    who: "Students entering Class 12",
    desc: "Aligns CBSE/BSEB Class 12 board preparation with Class 11 revision capsules and full-length OMR mock tests.",
    href: "/neet-class-12-in-patna",
  },
  {
    badge: "1-Year Repeater",
    title: "NEET Dropper / Repeater Batch",
    who: "Class 12 passouts targeting a rank jump",
    desc: "Full Class 11 & 12 revision without board distractions, diagnostic scorecard review, and 50+ simulated OMR mock tests.",
    href: "/neet-dropper-coaching-in-patna",
  },
];

export default function MedicalCoachingView() {
  return (
    <>
      <Navbar />

      <ProgramHero
        eyebrow="Medical Entrance Wing · Saketpuri & Bajar Samiti, Patna"
        headingLine1="Medical Coaching"
        headingLine2="in Patna"
        rotatingKeywords={[
          "in Patna",
          "for NEET-UG & MBBS",
          "Near NMCH Saketpuri",
          "Small 35–45 Batches",
        ]}
        subtitle="Structured classroom coaching for NEET-UG and MBBS entrance in Patna, pairing NCERT Biology and Chemistry mastery with Physics numericals, OMR mock testing, and daily 1-on-1 doubt desks."
        accent="plum"
        defaultSlide="neet"
        enrollCourse="NEET UG"
      />

      <InPageJumpLinks
        items={[
          { label: "At a Glance", href: "#at-a-glance" },
          { label: "MBBS Admission Path", href: "#mbbs-roadmap" },
          { label: "Bihar Medical Colleges", href: "#bihar-medical-colleges" },
          { label: "Medical Batches", href: "#medical-batches" },
          { label: "Hostel & Campus", href: "#outstation-support" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />

      {/* Editorial Metadata & Front-Loaded Summary */}
      <section className="bg-white border-b border-zinc-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-600 mb-4">
            <span className="font-semibold text-[#522871]">
              Reviewed by Team Excellent NEET Medical Faculty
            </span>
            <span>·</span>
            <span>Last updated: December 2026</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#522871]" />
              Near NMCH College, Saketpuri, Patna 800016
            </span>
          </div>

          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed">
            Team Excellent Career Institute provides classroom medical coaching in Patna for students aiming at MBBS, BDS, and AYUSH seats through NTA NEET-UG. Located in Saketpuri and Bajar Samiti near NMCH College, our medical wing runs focused 35 to 45 student batches for Class 11, Class 12, and repeaters, combining line-by-line NCERT Biology, Chemistry mechanisms, step-by-step Physics numericals, and weekly pen-and-paper OMR tests.
          </p>
        </div>
      </section>

      <StudentShowcaseSection
        variant="split-spotlight"
        category="neet"
        title="Medical Selections from Patna Classrooms"
        subtitle="Students from Team Excellent who secured MBBS seats in AIIMS, PMCH, DMCH, NMCH, and government medical colleges."
      />

      <main className="bg-[#F8F8FA] py-14 px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* At a Glance Table */}
          <section className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
            <div className="p-6 sm:p-8 border-b border-zinc-200">
              <h2
                id="at-a-glance"
                className="scroll-mt-24 text-2xl sm:text-3xl font-bold text-[#1E1B4B]"
              >
                Medical Coaching at Team Excellent Patna at a Glance
              </h2>
              <p className="text-sm text-zinc-600 mt-1.5">
                Key facts on batch size, OMR testing, doubt support, and campus location.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <tbody className="divide-y divide-zinc-200">
                  {AT_A_GLANCE.map((row) => (
                    <tr key={row.label} className="hover:bg-zinc-50/70">
                      <th
                        scope="row"
                        className="py-3.5 px-4 sm:px-6 font-semibold text-[#1E1B4B] w-2/5 sm:w-1/3 bg-[#F8F8FA]"
                      >
                        {row.label}
                      </th>
                      <td className="py-3.5 px-4 sm:px-6 text-zinc-700">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4-Step MBBS Path */}
          <section>
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#522871]">
                MBBS &amp; Medical Roadmap
              </span>
              <h2
                id="mbbs-roadmap"
                className="scroll-mt-24 text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-2"
              >
                From Patna Classroom to an MBBS Seat: The 4-Step Path
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 mt-2">
                Always verify current-year NEET-UG exam dates and counselling rules on official government portals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {MBBS_PATH_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm"
                >
                  <span className="text-xs font-bold text-[#522871] tabular-nums">
                    STEP {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#1E1B4B] mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-xs sm:text-sm">
              <a
                href="https://neet.nta.nic.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:border-[#522871] text-[#1E1B4B] font-medium"
              >
                NTA NEET-UG Portal <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://mcc.nic.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:border-[#522871] text-[#1E1B4B] font-medium"
              >
                MCC AIQ Counselling <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://bceceboard.bihar.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:border-[#522871] text-[#1E1B4B] font-medium"
              >
                BCECEB Bihar UGMAC <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          {/* Bihar Medical Colleges Overview */}
          <section className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#522871] mb-1">
                  <Building2 className="w-4 h-4" />
                  Target Medical Institutions
                </div>
                <h2
                  id="bihar-medical-colleges"
                  className="scroll-mt-24 text-2xl sm:text-3xl font-bold text-[#1E1B4B]"
                >
                  Government Medical Colleges Targeted by Bihar Aspirants
                </h2>
              </div>
              <Link
                href="/college-predictor"
                className="text-xs sm:text-sm font-semibold text-[#522871] hover:underline inline-flex items-center gap-1 shrink-0"
              >
                Try Medical College Predictor <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {BIHAR_COLLEGES.map((col) => (
                <div
                  key={col.name}
                  className="p-4 rounded-xl bg-[#F8F8FA] border border-zinc-200"
                >
                  <h3 className="font-bold text-sm text-[#1E1B4B]">{col.name}</h3>
                  <p className="text-xs font-semibold text-[#522871] mt-1">
                    {col.quota}
                  </p>
                  <p className="text-xs text-zinc-600 mt-1">{col.city}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Medical Batches */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#522871]">
                  Classroom Programs
                </span>
                <h2
                  id="medical-batches"
                  className="scroll-mt-24 text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1"
                >
                  Medical Coaching Batches at Team Excellent Patna
                </h2>
              </div>
              <Link
                href="/best-neet-coaching-in-patna"
                className="text-xs sm:text-sm font-semibold text-[#522871] hover:underline inline-flex items-center gap-1"
              >
                View Full NEET Coaching Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {MEDICAL_BATCHES.map((batch) => (
                <div
                  key={batch.title}
                  className="bg-white rounded-xl border border-zinc-200 border-t-4 border-t-[#522871] p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-purple-50 text-[#522871] mb-3">
                      {batch.badge}
                    </span>
                    <h3 className="text-lg font-bold text-[#1E1B4B]">
                      {batch.title}
                    </h3>
                    <p className="text-xs font-medium text-zinc-500 mt-1 mb-3">
                      {batch.who}
                    </p>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                      {batch.desc}
                    </p>
                  </div>
                  <Link
                    href={batch.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#522871] hover:underline"
                  >
                    Explore Batch Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Outstation & Campus Support */}
          <section className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#522871]">
                  <Users className="w-4 h-4" />
                  Patna Campus &amp; Outstation Support
                </div>
                <h2
                  id="outstation-support"
                  className="scroll-mt-24 text-2xl sm:text-3xl font-bold text-[#1E1B4B]"
                >
                  Built for Patna Local &amp; Bihar Outstation Medical Aspirants
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Students come to Bajar Samiti and Saketpuri from across Bihar. Our campus is situated near NMCH College with easy connectivity from Kankarbagh, Rajendra Nagar, and Boring Road.
                </p>
                <ul className="space-y-2.5 text-sm text-zinc-700">
                  {[
                    "Guidance for nearby verified boys and girls hostels and PGs",
                    "Quiet classroom library and self-study space between lectures",
                    "Same-day 1-on-1 faculty doubt desks for Physics, Chemistry & Biology",
                    "Regular test score updates shared with parents",
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#522871] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 bg-[#F8F8FA] rounded-xl border border-zinc-200 p-6 space-y-4">
                <h3 className="font-bold text-lg text-[#1E1B4B] flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-[#522871]" />
                  Diagnostic &amp; Scholarship Tools
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/scholarship" className="text-[#522871] font-medium hover:underline inline-flex items-center gap-1.5">
                      <ClipboardCheck className="w-4 h-4" /> Apply for TE-MAT (Up to 100% Waiver)
                    </Link>
                  </li>
                  <li>
                    <Link href="/rank-predictor" className="text-[#522871] font-medium hover:underline inline-flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" /> NEET Marks vs Rank Predictor
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare-jee-neet-coaching-patna" className="text-[#522871] font-medium hover:underline inline-flex items-center gap-1.5">
                      <ArrowRight className="w-4 h-4" /> Compare Coaching Formats in Patna
                    </Link>
                  </li>
                  <li>
                    <Link href="/result/neet" className="text-[#522871] font-medium hover:underline inline-flex items-center gap-1.5">
                      <ArrowRight className="w-4 h-4" /> View Verified NEET-UG Selections
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Enroll / Free Demo Section */}
          <section
            id="enroll"
            className="scroll-mt-24 rounded-2xl bg-[#522871] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-purple-200">
                Free Demo Class &amp; Fee Breakdown
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                Book a Free Medical Coaching Demo in Patna
              </h2>
              <p className="text-sm text-purple-100 mt-2 leading-relaxed">
                Visit our Saketpuri campus (Mon–Sat, 8:00 AM – 8:00 PM), attend a sample Biology or Physics class, inspect a mock OMR report, and request your batch fee breakdown.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <EnrollModalButton
                label="Open Enquiry Form"
                initialCourse="NEET UG"
                className="px-6 py-3.5 rounded-xl bg-white text-[#522871] hover:bg-purple-50 font-bold text-sm transition-colors cursor-pointer"
              />
              <a
                href="tel:+919942000371"
                className="px-6 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                +91 9942000371
              </a>
            </div>
          </section>
        </div>
      </main>

      <StudyMaterialSection
        type="neet"
        title="NCERT Medical Modules & OMR Test Series"
      />
      <TrustedSection />
      <Testimonials />
      <InlineEnquirySection defaultCourse="Class 11 Studying (for Medical)" />
      <FAQSection faqs={MEDICAL_COACHING_FAQS} />
      <ExploreLinks />
      <Footer />
    </>
  );
}

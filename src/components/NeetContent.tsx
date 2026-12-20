"use client";

import React, { useState } from "react";
import ProgramHero from "@/components/ProgramHero";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import InlineEnquirySection from "@/components/InlineEnquirySection";
import StudentShowcaseSection from "@/components/StudentShowcaseSection";
import Link from "next/link";
import {
  HeartPulse,
  BookOpen,
  Award,
  Layers,
  ArrowRight,
  GraduationCap,
  Laptop,
  HelpCircle,
  Trophy,
  TrendingUp,
  ClipboardCheck,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  Stethoscope,
  Target,
  ShieldCheck,
  Sparkles,
  Building2,
  PhoneCall,
  Calendar,
  FileCheck
} from "lucide-react";
import EnrollmentForm from "@/components/EnrollmentForm";
import FAQSection from "@/components/FAQSection";
import TematSection from "@/components/TematSection";
import StudyMaterialSection from "@/components/StudyMaterialSection";

function NeetContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState("");

  const handleOpenModal = (course = "") => {
    setModalCourse(course);
    setIsModalOpen(true);
  };


  const keyHighlights = [
    {
      title: "Doctor & Specialist Faculty",
      desc: "Learn from seasoned medical education specialists and doctor mentors with 15+ years of NEET coaching experience."
    },
    {
      title: "100% NCERT-Driven Syllabus",
      desc: "Line-by-line NCERT deconstruction for Biology, Inorganic Chemistry, and Organic mechanisms to score 340+ in Biology."
    },
    {
      title: "Small Batch Mentorship (35-45)",
      desc: "Limited batch strength ensures individualized attention, daily teacher interaction, and tailored progress tracking."
    },
    {
      title: "Daily 1-on-1 Doubt Desk",
      desc: "Dedicated daily doubt counters to eliminate physics equation roadblocks and chemistry conceptual hurdles on the same day."
    },
    {
      title: "Real OMR Mock Test Series",
      desc: "Weekly pen-and-paper OMR tests simulating real NTA NEET exam hall conditions with detailed micro-level error analysis."
    },
    {
      title: "Up to 100% TE-MAT Scholarship",
      desc: "Merit-based fee concessions through the Team Excellent Mentorship & Admission Test (TE-MAT) for deserving medical aspirants across Bihar."
    }
  ];

  const comparisonData = [
    {
      feature: "Batch Size & Attention",
      teamExcellent: "Focused batches (35–45 students) for personal 1-on-1 attention",
      whatToCheck: "Ask for the written maximum batch cap per classroom before enrolling"
    },
    {
      feature: "Faculty Stability",
      teamExcellent: "Senior permanent subject mentors assigned to your batch for the full year",
      whatToCheck: "Confirm whether the faculty teaching your demo class will teach your batch all year"
    },
    {
      feature: "Doubt Solving Mechanism",
      teamExcellent: "In-person daily 1-on-1 doubt desk with subject faculty after classes",
      whatToCheck: "Verify whether doubts are solved same-day by main faculty or only via app/assistants"
    },
    {
      feature: "Physics for Medical Aspirants",
      teamExcellent: "Concept-first numerical shortcuts & step-by-step problem solving tailored for Bio students",
      whatToCheck: "Check if Physics is taught at NEET-UG depth rather than mixed with engineering batches"
    },
    {
      feature: "Test Series & Analytics",
      teamExcellent: "Weekly Pen-Paper OMR mock tests with mistake analysis & negative-mark tracking",
      whatToCheck: "Request a sample post-test report card and review schedule"
    },
    {
      feature: "Scholarship & Fee Transparency",
      teamExcellent: "Up to 100% tuition waiver via TE-MAT Exam with written fee & installment breakdown",
      whatToCheck: "Get total payable fee, study-material charges, and refund terms in writing"
    }
  ];

  const pillars = [
    {
      title: "Biology 360Â° NCERT Precision",
      icon: <Stethoscope className="w-6 h-6 text-[#522871]" />,
      bg: "bg-purple-50",
      border: "border-purple-200",
      desc: "Biology accounts for 360 marks (50% of the NEET exam). We teach every NCERT paragraph, diagram, footnote, and summary table with memory mnemonics, statement-type question drills, and assertion-reason tests."
    },
    {
      title: "Medical Physics Demystified",
      icon: <Target className="w-6 h-6 text-[#b72e2f]" />,
      bg: "bg-red-50",
      border: "border-red-200",
      desc: "We understand physics is the rank-deciding subject for medical students. Our educators break down complex mechanics, electrodynamics, and modern physics into easy formulas and calculus-free shortcut methods."
    },
    {
      title: "Chemistry Concept & Mechanism Mastery",
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-50",
      border: "border-blue-200",
      desc: "Covering Physical Chemistry numericals, Organic Chemistry reaction mechanisms and named reactions, and Inorganic Chemistry NCERT trends with daily practice problem sheets (DPPs)."
    },
    {
      title: "Real OMR Exam Simulation",
      icon: <ClipboardCheck className="w-6 h-6 text-emerald-600" />,
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      desc: "Weekly timed exams on standardized physical OMR sheets to train students in time allocation (3 hours 20 mins), question selection speed, and bubbling accuracy to eliminate negative marking."
    }
  ];

  const batches = [
    {
      badge: "2-Year Program",
      badgeColor: "bg-purple-100 text-[#522871]",
      title: "NEET Class 11 (2-Year Foundation)",
      target: "For Students moving to Class 11",
      desc: "Lays a rock-solid foundation for NEET UG alongside CBSE/BSEB school curriculum. Covers complete Class 11 & Class 12 NEET syllabus with thorough NCERT mastery.",
      points: [
        "Comprehensive Class 11 NCERT line-by-line coverage",
        "Step-by-step foundation in Physics & Physical Chemistry",
        "Weekly unit tests & cumulative quarterly exams",
        "Direct link to Class 12 advance batches"
      ],
      link: "/neet-coaching-in-patna",
      linkText: "View Class 11 Details"
    },
    {
      badge: "1-Year Program",
      badgeColor: "bg-red-100 text-[#b72e2f]",
      title: "NEET Class 12 (Target Program)",
      target: "For Students moving to Class 12",
      desc: "Designed to balance 12th Board examinations while simultaneously preparing for NEET UG. Includes rigorous revision of Class 11 topics and complete Class 12 syllabus drill.",
      points: [
        "100% Board exam syllabus mapping & answer writing",
        "High-density revision modules for Class 11 chapters",
        "Bi-weekly full-length NEET mock tests on OMR sheets",
        "Intensive doubt clearance desks"
      ],
      link: "/neet-class-12-in-patna",
      linkText: "View Class 12 Details"
    },
    {
      badge: "Rank Booster",
      badgeColor: "bg-blue-100 text-blue-700",
      title: "NEET Dropper / Repeater Batch",
      target: "For 12th Passout / Dropper Aspirants",
      desc: "A fast-track, high-intensity program focusing purely on NCERT mastery, 50,000+ question bank practice, error correction, and maximizing test scores to 650+.",
      points: [
        "Complete 11th & 12th syllabus revision in 8-9 months",
        "50+ full-syllabus simulated OMR mock tests",
        "Special focus on physics numericals & organic mechanisms",
        "1-on-1 performance tracking with doctor mentors"
      ],
      link: "/neet-dropper-coaching-in-patna",
      linkText: "View Dropper Details"
    }
  ];

  const medicalColleges = [
    "AIIMS Patna",
    "PMCH Patna",
    "NMCH Patna",
    "IGIMS Patna",
    "DMCH Darbhanga",
    "SKMCH Muzaffarpur",
    "ANMMCH Gaya",
    "JLNMC Bhagalpur",
    "VMMC & Safdarjung (New Delhi)",
    "BHU (IMS Varanasi)"
  ];

  const faqs = [
    {
      question: "Which is the best NEET coaching in Patna?",
      answer: "Team Excellent Career Institute is widely recognized as one of the best NEET coaching institutes in Patna, offering doctor-mentored biology preparation, top-tier physics & chemistry faculty, small batch sizes, and a proven track record of MBBS selections in AIIMS, PMCH, NMCH, and IGIMS."
    },
    {
      question: "Why choose Team Excellent for NEET UG preparation in Patna?",
      answer: "Team Excellent stands out with its 100% NCERT-aligned curriculum, 1-on-1 daily doubt desks, high-yield Daily Practice Problems (DPPs), real OMR-based simulated test series, small batches (35-45 students), and up to 100% scholarship via the TE-MAT exam."
    },
    {
      question: "What batches are available for NEET coaching at Team Excellent Patna?",
      answer: "We provide three specialized batches: (1) 2-Year Foundation Course for Class 11 students, (2) 1-Year Target Course for Class 12 students, and (3) Dropper/Repeater Batch for Class 12 passout aspirants."
    },
    {
      question: "What is the fee structure for NEET coaching at Team Excellent?",
      answer: "Our fee structure is affordable and transparent. Deserving students can avail up to 100% fee waivers on tuition through the Team Excellent Mentorship & Admission Test (TE-MAT)."
    },
    {
      question: "Does Team Excellent provide NEET study material and test series?",
      answer: "Yes, all students receive comprehensive printed theory modules, question banks, assertion-reason sheets, previous years' questions (PYQs), and full-length OMR mock tests with detailed performance reports."
    },
    {
      question: "How does Team Excellent help medical aspirants with Physics and Chemistry?",
      answer: "Medical students often struggle with physics numericals and organic mechanisms. We offer specialized numerical shortcut sessions, conceptual foundation lectures, and step-by-step problem-solving desks to build high confidence."
    },
    {
      question: "Where is Team Excellent NEET coaching located in Patna?",
      answer: "Our campus is conveniently located at Saketpuri, Near NMCH College, Bajar Samiti, Patna, Bihar (800016), easily reachable from Kankarbagh, Boring Road, Rajendra Nagar, and Bazar Samiti."
    },
    {
      question: "How can I apply for admission or book a free demo class?",
      answer: "You can apply online through our website enrollment form, call our admission helpdesk at +91-9942000371 / +91-9942000372, or visit our Saketpuri center for a direct counseling session and free demo classes."
    },
    {
      question: "What is the qualification of faculty members teaching NEET at Team Excellent?",
      answer: "Our faculty comprises seasoned medical entrance experts, ex-doctors, and experienced educators with over 10-15 years of dedicated experience mentoring top NEET rankers across India."
    },
    {
      question: "Are hostel and transport facilities available for outstation students?",
      answer: "Yes, we provide trusted assistance for hygienic, verified boys and girls hostels and PG accommodations located close to our Saketpuri campus, along with easy access to city transport."
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <ProgramHero
        eyebrow="Medical Entrance Â· Doctor & Specialist Faculty"
        headingLine1="Best NEET Coaching"
        headingLine2="in Patna"
        subtitle="Line-by-line NCERT Biology, Physical & Organic Chemistry, and Physics numericals paired with 100+ simulated OMR mock tests."
        accent="crimson"
        defaultSlide="neet"
        enrollCourse="NEET UG"
      />
      <InPageJumpLinks
        items={[
          { label: "Why Team Excellent", href: "#neet-highlights" },
          { label: "Institute Comparison", href: "#institute-comparison" },
          { label: "4-Pillar Strategy", href: "#academic-pillars" },
          { label: "Enquiry Form", href: "#enquiry-form" },
          { label: "FAQs", href: "#faqs" },
        ]}
      />
      <StudentShowcaseSection
        variant="split-spotlight"
        category="neet"
        title="NEET-UG Achievers from Patna"
      />

      {/* Main Content Body */}
      <section className="w-full bg-slate-50/50 py-16 px-4 sm:px-6">

        {/* Core Highlights Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#522871] text-xs sm:text-sm font-bold tracking-wider uppercase bg-purple-50 px-4 py-1.5 rounded-full border border-purple-100">
              Why We Are Ranked #1
            </span>
            <h2 id="neet-highlights" className="text-2xl sm:text-4xl font-extrabold text-[#1E1B4B] mt-4 mb-4 scroll-mt-24">
              What Makes Team Excellent the Best NEET Institute in Patna?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              We combine academic rigor, individual student tracking, and doctor-curated pedagogy to deliver consistent medical entrance toppers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyHighlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:border-purple-200 transition-all duration-300"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-purple-50 text-[#522871] mb-4">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Matrix: Team Excellent vs Other Institutes */}
        <div className="max-w-6xl mx-auto mt-24">
          <div className="text-center mb-12">
            <span className="text-[#522871] text-xs sm:text-sm font-bold tracking-wider uppercase bg-purple-50 px-4 py-1.5 rounded-full border border-purple-100">
              Institute Comparison Checklist
            </span>
            <h2 id="institute-comparison" className="text-2xl sm:text-4xl font-extrabold text-[#1E1B4B] mt-4 mb-4 scroll-mt-24">
              Team Excellent vs. What to Verify at Any Coaching in Patna
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              Compare our Saketpuri classroom standards against the key questions every NEET-UG aspirant and parent should ask before enrolling anywhere.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#522871] hover:bg-[#3f1d58] text-white">
                    <th className="p-4 sm:p-5 text-xs sm:text-sm font-bold uppercase tracking-wider">Comparison Parameter</th>
                    <th className="p-4 sm:p-5 text-xs sm:text-sm font-bold uppercase tracking-wider bg-white/10">Team Excellent Patna</th>
                    <th className="p-4 sm:p-5 text-xs sm:text-sm font-bold uppercase tracking-wider opacity-90">What to Verify Anywhere</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {comparisonData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                      <td className="p-4 sm:p-5 font-bold text-slate-800 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#522871]"></span>
                        {row.feature}
                      </td>
                      <td className="p-4 sm:p-5 text-emerald-800 font-semibold bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{row.teamExcellent}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-600">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#522871] shrink-0 mt-0.5" />
                          <span>{row.whatToCheck}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 4-Pillar Academic Strategy */}
        <div className="max-w-6xl mx-auto mt-24">
          <div className="text-center mb-14">
            <span className="text-[#522871] text-xs sm:text-sm font-bold tracking-wider uppercase bg-purple-50 px-4 py-1.5 rounded-full border border-purple-100">
              Academic Framework
            </span>
            <h2 id="academic-pillars" className="text-2xl sm:text-4xl font-extrabold text-[#1E1B4B] mt-4 mb-4 scroll-mt-24">
              Our 4-Pillar Medical Entrance Preparation Strategy
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-3xl mx-auto">
              Cracking NEET UG requires more than memorization. Our four-pillar strategy covers deep conceptual understanding, speed, accuracy, and test psychology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar, i) => (
              <div
                key={i}
                className="bg-white p-7 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${pillar.bg} border ${pillar.border} flex items-center justify-center shrink-0`}>
                      {pillar.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800">{pillar.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Batches Section */}
        <div className="max-w-6xl mx-auto mt-24">
          <div className="text-center mb-12">
            <span className="text-[#b72e2f] text-xs sm:text-sm font-bold tracking-wider uppercase bg-red-50 px-4 py-1.5 rounded-full border border-red-100">
              Target Batches
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E1B4B] mt-4 mb-4">
              NEET Preparation Batches for Every Academic Level
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              Select the batch aligned with your current academic standard to get structured syllabus coverage, test series, and revision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {batches.map((batch, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-100 shadow-md hover:shadow-xs hover:border-purple-200 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="p-8">
                  <span className={`${batch.badgeColor} text-xs font-extrabold uppercase px-3.5 py-1 rounded-full`}>
                    {batch.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mt-4 mb-1">
                    {batch.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#522871] mb-3">{batch.target}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {batch.desc}
                  </p>
                  <ul className="space-y-2.5 text-slate-700 text-xs sm:text-sm font-medium">
                    {batch.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-6 sm:px-8 pb-8 pt-4 border-t border-slate-50 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleOpenModal(batch.title)}
                    className="w-full sm:w-1/2 bg-[#522871] hover:bg-[#8424bd] text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition duration-300 shadow-sm flex items-center justify-center"
                  >
                    Enroll Now
                  </button>
                  <Link
                    href={batch.link}
                    className="w-full sm:w-1/2 bg-purple-50 hover:bg-purple-100 text-[#522871] border border-purple-200 font-bold py-3 rounded-xl text-xs sm:text-sm text-center transition duration-300 flex items-center justify-center"
                  >
                    {batch.linkText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TE-MAT Scholarship Banner */}
        <TematSection theme="red" />

        {/* Proven Medical College Selections Banner */}
        <div className="max-w-6xl mx-auto mt-24 bg-gradient-to-r from-[#1e1b4b] via-[#311042] to-[#5B2D7C] text-white rounded-xl p-8 sm:p-12 shadow-xs relative overflow-hidden">
          <div className="relative z-10 max-w-4xl">
            <span className="text-amber-400 text-xs sm:text-sm font-extrabold uppercase tracking-wider">
              Proven Track Record
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-2 mb-4">
              Our Students Secure Admissions in Top Government Medical Colleges
            </h2>
            <p className="text-purple-100 text-sm sm:text-base leading-relaxed mb-8">
              Every year, Team Excellent students clear NEET UG with outstanding scores to secure government MBBS and BDS seats in Bihar and across India.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {medicalColleges.map((college, i) => (
                <span
                  key={i}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl backdrop-blur-sm transition-all"
                >
                  {college}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Patna Center Location & Facilities */}
        <div className="max-w-6xl mx-auto mt-24 bg-white rounded-xl p-8 sm:p-10 border border-slate-100 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-[#522871] text-xs sm:text-sm font-bold tracking-wider uppercase bg-purple-50 px-4 py-1.5 rounded-full border border-purple-100">
                Patna Center Facilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] mt-4 mb-4">
                State-of-the-Art Medical Learning Infrastructure
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Our campus in Saketpuri (Near NMCH College, Bajar Samiti) provides the ideal focused environment for intense medical entrance preparation:
              </p>
              <ul className="space-y-3 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Fully Air-Conditioned Smart Digital Classrooms</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Quiet Reading Library & Self-Study Hall for NEET Aspirants</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Biometric Attendance & Instant SMS Parent Updates</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>Safe, Verified Boys & Girls Hostel Accommodation Assistance Nearby</span>
                </li>
              </ul>
            </div>
            <div className="bg-purple-50/70 p-6 sm:p-8 rounded-xl border border-purple-100 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-lg font-bold text-[#522871] mb-2 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#522871]" /> Visit Our Patna Campus
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mb-4">
                  Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna, Bihar - 800016
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-slate-700 font-semibold">
                  <p>Phone: <a href="tel:+919942000371" className="text-[#522871] hover:underline">+91-9942000371</a>, <a href="tel:+919942000372" className="text-[#522871] hover:underline">+91-9942000372</a></p>
                  <p>Email: <a href="mailto:teamexcellentpatna@gmail.com" className="text-[#522871] hover:underline">teamexcellentpatna@gmail.com</a></p>
                  <p>Open: Monday – Saturday, 8:00 AM – 8:00 PM</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-purple-200/60 flex gap-3">
                <a
                  href="https://www.google.com/maps?cid=16308605353139354202"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#522871] hover:bg-[#8424bd] text-white text-center font-bold py-3 rounded-xl text-xs sm:text-sm transition duration-200 shadow-sm"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Commitment & Internal Cluster Linking Banner */}
        <div className="max-w-4xl mx-auto mt-20 text-center bg-purple-50 p-8 sm:p-10 rounded-xl shadow-inner border border-purple-100">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#522871] mb-6 flex items-center justify-center gap-2">
            <Award className="w-7 h-7 text-purple-600" /> Complete Medical Guidance at Team Excellent
          </h2>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Team Excellent is committed to delivering top medical guidance in Patna through our NCERT-focused curriculum, 1-on-1 daily mentorship, and comprehensive test series. Explore our specialized programs:{" "}
            <Link href="/neet-coaching-in-patna" className="text-[#522871] font-bold hover:underline">
              NEET Coaching for Class 11
            </Link>
            ,{" "}
            <Link href="/neet-class-12-in-patna" className="text-[#522871] font-bold hover:underline">
              NEET & Class 12 Coaching in Patna
            </Link>
            , and{" "}
            <Link href="/neet-dropper-coaching-in-patna" className="text-[#522871] font-bold hover:underline">
              NEET Dropper Coaching in Patna
            </Link>
            . Check our student achievements in{" "}
            <Link href="/result/neet" className="text-[#b72e2f] font-bold hover:underline">
              NEET Results & Selections
            </Link>
            , read expert{" "}
            <Link href="/blogs" className="text-[#522871] font-bold hover:underline">
              Medical Preparation Guides
            </Link>
            , evaluate your estimated score with the{" "}
            <Link href="/rank-predictor" className="text-[#522871] font-bold hover:underline">
              JEE & NEET Rank Predictor
            </Link>
            , or discover fee concessions on our{" "}
            <Link href="/scholarship" className="text-[#b72e2f] font-bold hover:underline">
              TE-MAT Scholarship Page
            </Link>
            . For engineering aspirants, explore our{" "}
            <Link href="/iit-jee-coaching-in-patna" className="text-[#522871] font-bold hover:underline">
              IIT JEE Coaching in Patna
            </Link>
            . Ready to start? View our{" "}
            <Link href="/admission" className="text-[#b72e2f] font-bold hover:underline">
              Admission Guidelines
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-[#b72e2f] font-bold hover:underline">
              Contact our admissions desk
            </Link>{" "}
            today.
          </p>
        </div>

        {/* NEET Study Material Section */}
        <StudyMaterialSection type="neet" title="NEET Study Material & Doctor-Curated Modules" />

        {/* FAQ Section */}
        <InlineEnquirySection defaultCourse="Class 11 Studying (for Medical)" />
      <FAQSection faqs={faqs} />
      </section>

      {/* Enrollment Modal */}
      <EnrollmentForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialCourse={modalCourse}
      />
    </div>
  );
}

export default NeetContent;

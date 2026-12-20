"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Mail,
  Phone,
  Home,
  Award,
  BookOpen,
  GraduationCap,
  Compass,
  Info,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import TeamExcellent from "@/assets/TeamExcellent.webp";

interface NavMenuItem {
  to: string;
  title: string;
  desc?: string;
  badge?: string;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const jeeItems: NavMenuItem[] = [
    {
      to: "/best-jee-coaching-in-patna",
      title: "Best JEE Coaching in Patna",
      desc: "Program overview, pedagogy, and engineering results",
      badge: "Overview",
    },
    {
      to: "/iit-jee-coaching-in-patna",
      title: "IIT-JEE Complete Program",
      desc: "2-Year classroom coaching for Class 11",
      badge: "Class 11",
    },
    {
      to: "/jee-main-coaching-in-patna",
      title: "JEE Main Coaching",
      desc: "NTA CBT pattern syllabus, PYQs, and speed drills",
    },
    {
      to: "/jee-advanced-coaching-in-patna",
      title: "JEE Advanced Coaching",
      desc: "Multi-concept problem solving and rank booster",
    },
    {
      to: "/jee-coaching-in-patna",
      title: "JEE Class 12 Program",
      desc: "Integrated 12th Board + JEE Main & Advanced",
    },
    {
      to: "/jee-dropper-coaching-in-patna",
      title: "JEE Droppers Batch",
      desc: "1-year intensive repeater batch",
    },
  ];

  const neetItems: NavMenuItem[] = [
    {
      to: "/best-neet-coaching-in-patna",
      title: "Best NEET Coaching in Patna",
      desc: "Medical entrance program overview and results",
      badge: "Overview",
    },
    {
      to: "/medical-coaching-in-patna",
      title: "Medical Coaching in Patna",
      desc: "MBBS, AIIMS & Bihar UGMAC medical roadmap",
    },
    {
      to: "/neet-coaching-in-patna",
      title: "NEET Complete Hub (Class 11)",
      desc: "2-Year NCERT medical foundation",
    },
    {
      to: "/neet-class-12-in-patna",
      title: "NEET Class 12 (1-Yr)",
      desc: "1-Year board and NEET preparation",
    },
    {
      to: "/neet-dropper-coaching-in-patna",
      title: "NEET Droppers Batch",
      desc: "Repeater batch with 100+ OMR mock tests",
    },
  ];

  const foundationItems: NavMenuItem[] = [
    {
      to: "/class-6-to-10",
      title: "Class 6-10 Foundation Hub",
      desc: "Olympiad, NTSE, and school foundation",
      badge: "Hub",
    },
    { to: "/class-6-in-patna", title: "Class 6 Program", desc: "Core Math & Science basics" },
    { to: "/class-7-in-patna", title: "Class 7 Program", desc: "Conceptual mastery in STEM" },
    { to: "/class-8-in-patna", title: "Class 8 Program", desc: "Pre-foundation & Olympiad prep" },
    { to: "/class-9-in-patna", title: "Class 9 Program", desc: "Board + competitive bridge" },
    { to: "/class-10-in-patna", title: "Class 10 Board & NTSE", desc: "10th Board & NTSE preparation" },
  ];

  const resultsItems: NavMenuItem[] = [
    {
      to: "/result",
      title: "All Results & Achievers",
      desc: "JEE & NEET selections from Patna",
    },
    {
      to: "/result/jee",
      title: "JEE Results",
      desc: "IIT & NIT selections",
    },
    {
      to: "/result/neet",
      title: "NEET Results",
      desc: "AIIMS & Government Medical College rankers",
    },
    {
      to: "/success-stories",
      title: "Success Stories",
      desc: "Student journeys & IIT/NEET selections",
    },
    {
      to: "/scholarship",
      title: "TE-MAT Scholarship",
      desc: "Up to 100% fee waiver entrance test",
    },
  ];

  const resourcesItems: NavMenuItem[] = [
    {
      to: "/study-material",
      title: "Study Material",
      desc: "NCERT modules, DPPs, and formula booklets",
    },
    {
      to: "/test-series",
      title: "Test Series",
      desc: "Offline OMR & NTA CBT mock tests",
    },
    {
      to: "/rank-predictor",
      title: "Rank Predictor",
      desc: "Estimate rank from expected marks",
    },
    {
      to: "/college-predictor",
      title: "College Predictor",
      desc: "Check eligible IITs, NITs, and Medical Colleges",
    },
    {
      to: "/blogs",
      title: "Blogs & Articles",
      desc: "Exam strategy and preparation guides",
    },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white border-b border-zinc-200">
      {/* Top Utility Bar */}
      <div className="w-full bg-[#431F5E] text-purple-100 text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-white/15 text-white text-[11px] font-semibold tracking-wide border border-white/20">
              TE-MAT 2026–27
            </span>
            <span className="hidden sm:inline text-purple-100">
              Admissions open for JEE, NEET &amp; Foundation batches in Patna.
            </span>
            <Link
              href="/admission"
              className="text-amber-300 font-semibold underline underline-offset-4 hover:text-white transition-colors"
            >
              Apply now
            </Link>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-purple-100">
            <a
              href="tel:+919942000371"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-medium">+91 9942000371</span>
            </a>
            <span className="hidden md:inline text-purple-300/40">|</span>
            <a
              href="mailto:teamexcellentpatna@gmail.com"
              className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-purple-200" />
              <span>teamexcellentpatna@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav aria-label="Main Navigation" className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src={TeamExcellent}
              alt="Team Excellent Career Institute Logo"
              className="w-40 sm:w-44 md:w-48 h-auto object-contain"
              width={192}
              height={42}
              priority
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-semibold text-zinc-700">
            <NavItem to="/" label="Home" active={pathname === "/"} />

            <Dropdown
              to="/best-jee-coaching-in-patna"
              label="IIT JEE"
              items={jeeItems}
              active={pathname.includes("jee")}
            />

            <Dropdown
              to="/best-neet-coaching-in-patna"
              label="NEET"
              items={neetItems}
              active={pathname.includes("neet") || pathname.includes("medical")}
            />

            <Dropdown
              to="/class-6-to-10"
              label="Foundation"
              items={foundationItems}
              active={pathname.includes("class-")}
            />

            <Dropdown
              to="/result"
              label="Results"
              items={resultsItems}
              active={
                pathname.startsWith("/result") || pathname === "/scholarship"
              }
            />

            <Dropdown
              to="/study-material"
              label="Resources"
              items={resourcesItems}
              active={[
                "/study-material",
                "/test-series",
                "/rank-predictor",
                "/college-predictor",
                "/blogs",
              ].some((p) => pathname.startsWith(p))}
            />

            <NavItem to="/about" label="About" active={pathname === "/about"} />

            <li className="ml-3">
              <Link
                href="/contact"
                className="px-4 py-2 bg-[#522871] hover:bg-[#3f1d58] text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </li>
          </ul>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 text-zinc-700 hover:bg-zinc-100 rounded-lg border border-zinc-200 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="lg:hidden fixed inset-0 bg-zinc-950/50 z-[100]"
          />

          <div className="lg:hidden fixed top-0 left-0 h-full w-[310px] sm:w-[340px] bg-white border-r border-zinc-200 z-[110] flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between p-4 border-b border-zinc-200">
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <Image
                    src={TeamExcellent}
                    alt="Team Excellent Logo"
                    width={150}
                    height={34}
                    className="h-8 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                <NavItemMobile
                  to="/"
                  label="Home"
                  icon={<Home className="w-4 h-4 text-[#522871]" />}
                  onClick={() => setIsOpen(false)}
                />
                <DropdownMobile
                  label="IIT JEE"
                  icon={<GraduationCap className="w-4 h-4 text-[#522871]" />}
                  items={jeeItems}
                  onClose={() => setIsOpen(false)}
                />
                <DropdownMobile
                  label="NEET"
                  icon={<Stethoscope className="w-4 h-4 text-[#b72e2f]" />}
                  items={neetItems}
                  onClose={() => setIsOpen(false)}
                />
                <DropdownMobile
                  label="Foundation"
                  icon={<BookOpen className="w-4 h-4 text-zinc-700" />}
                  items={foundationItems}
                  onClose={() => setIsOpen(false)}
                />
                <DropdownMobile
                  label="Results"
                  icon={<Award className="w-4 h-4 text-zinc-700" />}
                  items={resultsItems}
                  onClose={() => setIsOpen(false)}
                />
                <DropdownMobile
                  label="Resources"
                  icon={<Compass className="w-4 h-4 text-zinc-700" />}
                  items={resourcesItems}
                  onClose={() => setIsOpen(false)}
                />
                <NavItemMobile
                  to="/about"
                  label="About Us"
                  icon={<Info className="w-4 h-4 text-zinc-700" />}
                  onClick={() => setIsOpen(false)}
                />
              </div>

              <div className="p-4 border-t border-zinc-200 bg-zinc-50 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="tel:+919942000371"
                    className="flex items-center justify-center gap-1.5 py-2.5 bg-white border border-zinc-200 text-zinc-800 text-xs font-semibold rounded-lg hover:bg-zinc-100 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#522871]" />
                    <span>Call Now</span>
                  </a>
                  <Link
                    href="/scholarship"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 bg-white border border-zinc-200 text-zinc-800 text-xs font-semibold rounded-lg hover:bg-zinc-100 transition-colors"
                  >
                    <Award className="w-3.5 h-3.5 text-[#b72e2f]" />
                    <span>Scholarship</span>
                  </Link>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#522871] hover:bg-[#3f1d58] text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="text-[11px] text-zinc-600 text-center pt-1">
                  +91 9942000371 · teamexcellentpatna@gmail.com
                </div>
              </div>
            </div>
          </>
        )}
    </header>
  );
}

function NavItem({
  to,
  label,
  active,
}: {
  to: string;
  label: string;
  active: boolean;
}) {
  return (
    <li>
      <Link
        href={to}
        className={`px-3 py-2 rounded-lg transition-colors hover:text-[#522871] hover:bg-zinc-100 ${
          active ? "text-[#522871] bg-zinc-100" : ""
        }`}
      >
        {label}
      </Link>
    </li>
  );
}

function Dropdown({
  label,
  items,
  to,
  active,
}: {
  label: string;
  items: NavMenuItem[];
  to: string;
  active: boolean;
}) {
  return (
    <li className="relative group py-2">
      <Link
        href={to}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors hover:text-[#522871] hover:bg-zinc-100 ${
          active ? "text-[#522871] bg-zinc-100" : ""
        }`}
      >
        <span>{label}</span>
        <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#522871] group-hover:rotate-180 transition-transform duration-200" />
      </Link>

      <div className="absolute left-0 top-[100%] pt-1 w-[300px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
        <div className="bg-white rounded-xl shadow-lg border border-zinc-200 p-1.5">
          {items.map((item, idx) => (
            <Link
              key={idx}
              href={item.to}
              className="group/item flex items-start justify-between p-2.5 rounded-lg hover:bg-zinc-50 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold text-zinc-900 group-hover/item:text-[#522871]">
                    {item.title}
                  </span>
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600">
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.desc && (
                  <p className="text-xs text-zinc-600 font-normal mt-0.5 line-clamp-1">
                    {item.desc}
                  </p>
                )}
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-300 group-hover/item:text-[#522871] mt-1 shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </li>
  );
}

function NavItemMobile({
  to,
  label,
  icon,
  onClick,
}: {
  to: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={to}
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-800 hover:bg-zinc-100 font-semibold text-sm transition-colors"
    >
      <span className="p-1.5 bg-zinc-100 rounded-md shrink-0">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

function DropdownMobile({
  label,
  icon,
  items,
  onClose,
}: {
  label: string;
  icon: React.ReactNode;
  items: NavMenuItem[];
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-zinc-800 hover:bg-zinc-100 font-semibold text-sm transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="p-1.5 bg-zinc-100 rounded-md shrink-0">{icon}</span>
          <span>{label}</span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
            open ? "rotate-180 text-[#522871]" : ""
          }`}
        />
      </button>

      {open && (
        <div className="overflow-hidden pl-9 pr-2 mt-1 space-y-1 border-l border-zinc-200 ml-5">
          {items.map((item, idx) => (
            <Link
              key={idx}
              href={item.to}
              onClick={onClose}
              className="block py-2 px-3 rounded-lg text-xs text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 font-medium transition-colors"
            >
              <span className="font-semibold text-zinc-800 block">
                {item.title}
              </span>
              {item.desc && (
                <span className="text-[11px] text-zinc-600">{item.desc}</span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

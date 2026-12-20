"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import TeamExcellent from "@/assets/TeamExcellent2.webp";
import toast from "react-hot-toast";
import { submitEnrollment } from "@/lib/enrollmentApi";
import { MapPin, Mail, Phone } from "lucide-react";
import CurvedLoop from "@/components/CurvedLoop";

export default function Footer() {
  const [enquiryData, setEnquiryData] = useState({
    fullName: "",
    mobileNumber: "",
    course: "",
    city: "Patna",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleEnquiryChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setEnquiryData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(enquiryData.mobileNumber)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      setSubmitting(true);
      await submitEnrollment(enquiryData);
      toast.success("Enquiry submitted successfully!");
      setEnquiryData({
        fullName: "",
        mobileNumber: "",
        course: "",
        city: "Patna",
      });
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error("Enquiry submission error:", error);
      toast.error(
        err?.message || "Failed to submit enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="w-full bg-[#F8F8FA] pb-2 overflow-hidden">
        <CurvedLoop
          marqueeText="IIT-JEE ✦ NEET-UG ✦ FOUNDATIONS ✦ TEAM EXCELLENT PATNA"
          shape="arc"
          speed={2}
          curveAmount={130}
          direction="left"
          fontSize={44}
          fontWeight={700}
          letterSpacing={1}
          separator="✦"
          outline={false}
          scrollBoost={0.4}
          edgeFade={10}
          interactive={true}
          pauseOnHover={true}
          separatorColor="#b72e2f"
          color="#522871"
        />
      </div>
      <footer className="w-full bg-[#4B2369] text-purple-100 pt-12 pb-8 border-t border-[#3B1A54]">
      {/* Quick Enquiry Bar */}
      <div className="max-w-7xl mx-auto px-6 pb-12 mb-12 border-b border-white/15">
        <div className="bg-[#3B1A54] rounded-xl p-6 md:p-8 border border-white/15 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="space-y-2 max-w-md">
            <h3 className="text-xl md:text-2xl font-bold text-white">
              Request a Counselor Callback
            </h3>
            <p className="text-purple-200 text-sm leading-relaxed">
              Leave your contact details and our Patna academic office will
              share batch schedules, fee structure, and TE-MAT dates.
            </p>
          </div>

          <form
            onSubmit={handleEnquirySubmit}
            className="w-full lg:w-auto flex-grow max-w-3xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 items-center"
          >
            <input
              type="text"
              name="fullName"
              aria-label="Your Name"
              value={enquiryData.fullName}
              onChange={handleEnquiryChange}
              placeholder="Student Name"
              className="w-full px-3.5 py-2.5 bg-white/10 border border-white/25 rounded-lg text-white placeholder-purple-200/70 focus:border-white focus:outline-none text-sm"
              required
            />
            <input
              type="tel"
              name="mobileNumber"
              aria-label="Mobile Number"
              value={enquiryData.mobileNumber}
              onChange={handleEnquiryChange}
              placeholder="10-Digit Mobile"
              className="w-full px-3.5 py-2.5 bg-white/10 border border-white/25 rounded-lg text-white placeholder-purple-200/70 focus:border-white focus:outline-none text-sm"
              required
            />
            <div className="relative w-full">
              <select
                name="course"
                aria-label="Select Course"
                value={enquiryData.course}
                onChange={handleEnquiryChange}
                className="w-full px-3.5 py-2.5 bg-white/10 border border-white/25 rounded-lg text-white focus:border-white focus:outline-none text-sm cursor-pointer appearance-none"
                required
              >
                <option value="" className="text-zinc-800" disabled>
                  Target Course
                </option>
                <option value="JEE Main/Advanced" className="text-zinc-800">
                  JEE Preparation
                </option>
                <option value="NEET UG Medical" className="text-zinc-800">
                  NEET Preparation
                </option>
                <option
                  value="School Foundation Class 6-10"
                  className="text-zinc-800"
                >
                  Class 6–10 Foundation
                </option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-purple-200">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              aria-label="Submit Form"
              className="w-full px-5 py-2.5 bg-white hover:bg-purple-50 text-[#4B2369] font-bold rounded-lg transition-colors text-sm whitespace-nowrap flex items-center justify-center min-h-[42px]"
            >
              {submitting ? "Submitting..." : "Request Call"}
            </button>
          </form>
        </div>
      </div>

      {/* Directory Columns */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
        <div>
          <Image
            src={TeamExcellent}
            alt="Team Excellent Career Institute Logo"
            className="w-40 md:w-44 rounded h-auto"
            width={176}
            height={38}
            loading="lazy"
            sizes="176px"
          />
          <p className="mt-4 text-sm text-purple-200 leading-relaxed">
            Classroom coaching in Patna for IIT-JEE, NEET UG, and Class 6–10
            foundations.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Institute
          </h3>
          <ul className="space-y-2.5 text-sm text-purple-200">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-white transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/admission"
                className="hover:text-white transition-colors"
              >
                Admission Process
              </Link>
            </li>
            <li>
              <Link
                href="/blogs"
                className="hover:text-white transition-colors"
              >
                Blogs
              </Link>
            </li>
            <li>
              <Link
                href="/result"
                className="hover:text-white transition-colors"
              >
                Results &amp; Achievers
              </Link>
            </li>
            <li>
              <Link
                href="/careers"
                className="hover:text-white transition-colors"
              >
                Careers
              </Link>
            </li>
            <li>
              <Link
                href="/compare-jee-neet-coaching-patna"
                className="hover:text-white transition-colors"
              >
                Compare Coaching in Patna
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Programs
          </h3>
          <ul className="space-y-2 text-sm text-purple-200">
            <li>
              <Link
                href="/jee-coaching-in-patna"
                className="hover:text-white transition-colors"
              >
                JEE Coaching in Patna
              </Link>
            </li>
            <li>
              <Link
                href="/jee-dropper-coaching-in-patna"
                className="hover:text-white transition-colors"
              >
                JEE Droppers Batch
              </Link>
            </li>
            <li>
              <Link
                href="/iit-jee-coaching-in-patna"
                className="hover:text-white transition-colors"
              >
                IIT-JEE (Class 11)
              </Link>
            </li>
            <li>
              <Link
                href="/best-neet-coaching-in-patna"
                className="hover:text-white transition-colors"
              >
                Best NEET Coaching in Patna
              </Link>
            </li>
            <li>
              <Link
                href="/medical-coaching-in-patna"
                className="hover:text-white transition-colors"
              >
                Medical Coaching in Patna
              </Link>
            </li>
            <li>
              <Link
                href="/neet-coaching-in-patna"
                className="hover:text-white transition-colors"
              >
                NEET Coaching in Patna
              </Link>
            </li>
            <li>
              <Link
                href="/neet-dropper-coaching-in-patna"
                className="hover:text-white transition-colors"
              >
                NEET Droppers Batch
              </Link>
            </li>
            <li>
              <Link
                href="/neet-class-12-in-patna"
                className="hover:text-white transition-colors"
              >
                NEET Class 12 Boards
              </Link>
            </li>
            <li>
              <Link
                href="/class-6-to-10"
                className="hover:text-white transition-colors"
              >
                Class 6–10 Foundation
              </Link>
            </li>
            <li>
              <Link
                href="/scholarship"
                className="hover:text-white transition-colors"
              >
                Scholarship (TE-MAT)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Resources
          </h3>
          <ul className="space-y-2.5 text-sm text-purple-200">
            <li>
              <Link
                href="/study-material"
                className="hover:text-white transition-colors"
              >
                Study Material
              </Link>
            </li>
            <li>
              <Link
                href="/test-series"
                className="hover:text-white transition-colors"
              >
                Test Series
              </Link>
            </li>
            <li>
              <Link
                href="/rank-predictor"
                className="hover:text-white transition-colors"
              >
                Rank Predictor
              </Link>
            </li>
            <li>
              <Link
                href="/college-predictor"
                className="hover:text-white transition-colors"
              >
                College Predictor
              </Link>
            </li>
            <li>
              <Link
                href="/student-portal"
                className="hover:text-white transition-colors"
              >
                Student Portal
              </Link>
            </li>
            <li>
              <Link
                href="/admin-login"
                className="hover:text-white transition-colors"
              >
                Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Campus Address
          </h3>
          <address className="not-italic text-sm text-purple-200 space-y-2.5">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 text-amber-300 mt-0.5" />
              <span>
                Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri,
                Patna, Bihar 800016
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0 text-amber-300" />
              <span>teamexcellentpatna@gmail.com</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-amber-300" />
              <span>+91 9942000371, +91 9942000372</span>
            </p>
          </address>
          <div className="flex space-x-3 mt-4">
            <a
              href="https://www.facebook.com/share/1JTxznYnFg/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-purple-100 hover:text-white transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
            </a>
            <a
              href="https://www.instagram.com/team.excellent.patna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-purple-100 hover:text-white transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
            </a>
            <a
              href="https://www.linkedin.com/company/teamexcellentpatna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-purple-100 hover:text-white transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
            </a>
            <a
              href="https://www.youtube.com/@teamexcellentpatna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-purple-100 hover:text-white transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-lg"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 border-t border-white/15 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-purple-200">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Team Excellent Career Institute. All
          rights reserved.
        </p>
        <p className="text-center text-purple-200/90">
          Developed and maintained by{" "}
          <a
            href="https://webfloratechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
          >
            Webflora Technologies
          </a>
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/privacy-policy"
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="hover:text-white transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
    </>
  );
}

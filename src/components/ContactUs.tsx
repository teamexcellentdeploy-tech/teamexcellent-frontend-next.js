"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Contactimage from "@/assets/Contactimage.webp";
import InPageJumpLinks from "@/components/InPageJumpLinks";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  GraduationCap,
  Award,
  Building2,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  Send,
  CalendarCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { submitEnrollment } from "@/lib/enrollmentApi";
import RotatingText from "@/components/RotatingText";

const CAMPUS_FAQS = [
  {
    q: "What are the counseling hours at the Saketpuri, Patna center?",
    a: "Our admission desk is open Monday to Saturday from 8:00 AM to 8:00 PM. Walk-in counseling is available without prior appointment.",
  },
  {
    q: "Can students attend a free demo class before taking admission?",
    a: "Yes. Students can attend up to 2 demo classes in Physics, Chemistry, Biology, or Mathematics and review printed DPP sheets before enrolling.",
  },
  {
    q: "Are hostel and mess facilities available near Bajar Samiti?",
    a: "Yes. Separate boys and girls hostels, PGs, and quiet reading libraries are located within a 5-minute walk of our Saketpuri campus.",
  },
  {
    q: "How do I register for the T-MAT Scholarship Test?",
    a: "You can register online on the Scholarship page or fill out the callback form here to book your offline T-MAT test slot in Patna.",
  },
];

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    course: "Class 11 Studying (for Engineering)",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [callbackSent, setCallbackSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const mobileRegex = /^\d{10}$/;
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      toast.error("Please enter student name (minimum 3 letters)");
      return;
    }
    if (!mobileRegex.test(formData.mobile.trim())) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      setSubmitting(true);
      await submitEnrollment({
        fullName: formData.name.trim(),
        mobileNumber: formData.mobile.trim(),
        course: formData.course,
        city: "Patna",
        query: formData.message.trim(),
      });
      toast.success("Callback request saved! Our counselor will call shortly.");
      setCallbackSent(true);
      setFormData({
        name: "",
        mobile: "",
        course: "Class 11 Studying (for Engineering)",
        message: "",
      });
    } catch (error: unknown) {
      const err = error as { message?: string };
      toast.error(err?.message || "Could not submit request. Try WhatsApp below.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const whatsappNumber = "919942000371";
    const text = `Hello Team Excellent, I am ${
      formData.name || "a student"
    }. Mobile: ${formData.mobile || "N/A"}. Interested in: ${
      formData.course
    }. Query: ${formData.message || "Batch & admission details"}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section className="w-full bg-white pt-32 lg:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Split */}
        <div className="flex flex-col lg:flex-row items-center gap-10 pb-12 border-b border-zinc-200">
          <div className="w-full lg:w-1/2 text-left">
            <span className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-[#F8F8FA] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Patna Admission Desk · Saketpuri
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] mt-3 leading-tight tracking-tight">
              Visit Our Campus or{" "}
              <RotatingText
                texts={[
                  "Get in Touch",
                  "Book Free Demo",
                  "JEE & NEET Counseling",
                  "Saketpuri, Patna",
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
            <p className="mt-4 text-base sm:text-lg text-zinc-700 leading-relaxed max-w-xl">
              Speak directly with our Patna academic counselors Monday to
              Saturday, 8:00 AM to 8:00 PM. Review our{" "}
              <Link
                href="/admission"
                className="font-semibold text-[#522871] underline underline-offset-4"
              >
                Admission Procedure
              </Link>{" "}
              or explore{" "}
              <Link
                href="/iit-jee-coaching-in-patna"
                className="font-semibold text-[#522871] underline underline-offset-4"
              >
                IIT-JEE
              </Link>{" "}
              and{" "}
              <Link
                href="/neet-coaching-in-patna"
                className="font-semibold text-[#b72e2f] underline underline-offset-4"
              >
                NEET-UG
              </Link>{" "}
              classroom batches.
            </p>

            {/* Quick Action Contact Bar */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="tel:+919942000371"
                className="p-3.5 rounded-xl border border-zinc-200 bg-[#F8F8FA] hover:border-[#522871]/50 transition-colors flex items-center gap-3"
              >
                <div className="p-2 rounded-lg bg-white border border-zinc-200 text-[#522871]">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-600">
                    Call Desk
                  </div>
                  <div className="text-xs font-bold text-[#1E1B4B] truncate">
                    +91 9942000371
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="p-3.5 rounded-xl border border-zinc-200 bg-[#F8F8FA] hover:border-emerald-600/50 transition-colors flex items-center gap-3 text-left"
              >
                <div className="p-2 rounded-lg bg-white border border-zinc-200 text-emerald-700">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-600">
                    WhatsApp
                  </div>
                  <div className="text-xs font-bold text-[#1E1B4B] truncate">
                    Instant Chat
                  </div>
                </div>
              </button>

              <a
                href="mailto:teamexcellentpatna@gmail.com"
                className="p-3.5 rounded-xl border border-zinc-200 bg-[#F8F8FA] hover:border-[#522871]/50 transition-colors flex items-center gap-3"
              >
                <div className="p-2 rounded-lg bg-white border border-zinc-200 text-[#b72e2f]">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-600">
                    Email
                  </div>
                  <div className="text-xs font-bold text-[#1E1B4B] truncate">
                    Academic Office
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-[#F8F8FA] p-4">
              <Image
                src={Contactimage}
                alt="Contact Team Excellent Career Institute for JEE and NEET Coaching"
                width={560}
                height={370}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 448px"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <InPageJumpLinks
            items={[
              { label: "Campus Address & Hours", href: "#campus-address" },
              { label: "Enquiry Form", href: "#enquiry-form" },
              { label: "Campus Visit Guide", href: "#campus-visit" },
              { label: "Quick FAQs", href: "#faqs" },
            ]}
          />
        </div>

        {/* Address Details & Dual-Channel Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          {/* Left Column: Campus Info + Landmarks */}
          <div className="lg:col-span-5 p-7 bg-[#F8F8FA] rounded-2xl border border-zinc-200 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#522871]">
                Saketpuri Center
              </span>
              <h2 id="campus-address" className="text-2xl font-bold text-[#1E1B4B] mt-1 mb-6 scroll-mt-24">
                Campus Address &amp; Hours
              </h2>

              <div className="space-y-4 text-sm text-zinc-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#522871] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-[#1E1B4B]">
                      Main Classroom Campus
                    </div>
                    <p className="mt-0.5 leading-relaxed">
                      Near NMCH College, Bajar Samiti, New Kunj Colony,
                      Saketpuri, Patna, Bihar 800016, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#522871] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-[#1E1B4B]">
                      Admission Helplines
                    </div>
                    <p className="mt-0.5">
                      <a
                        href="tel:+919942000371"
                        className="hover:text-[#522871] font-medium"
                      >
                        +91 9942000371
                      </a>{" "}
                      /{" "}
                      <a
                        href="tel:+919942000372"
                        className="hover:text-[#522871] font-medium"
                      >
                        +91 9942000372
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#522871] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-[#1E1B4B]">Email</div>
                    <a
                      href="mailto:teamexcellentpatna@gmail.com"
                      className="hover:text-[#522871] underline underline-offset-2 mt-0.5 inline-block"
                    >
                      teamexcellentpatna@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#522871] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-[#1E1B4B]">
                      Visiting Hours
                    </div>
                    <p className="mt-0.5">
                      Mon – Sat: 8:00 AM – 8:00 PM · Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Useful Student Links
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/student-portal"
                  className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-semibold text-[#1E1B4B] hover:border-[#522871] transition-colors"
                >
                  Student Portal
                </Link>
                <Link
                  href="/rank-predictor"
                  className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-semibold text-[#1E1B4B] hover:border-[#522871] transition-colors"
                >
                  Rank Predictor
                </Link>
                <Link
                  href="/college-predictor"
                  className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-semibold text-[#1E1B4B] hover:border-[#522871] transition-colors"
                >
                  College Predictor
                </Link>
                <Link
                  href="/scholarship"
                  className="px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-xs font-semibold text-[#b72e2f] hover:border-[#b72e2f] transition-colors"
                >
                  T-MAT Scholarship
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Dual-Channel Callback & WhatsApp Form */}
          <div id="enquiry-form" className="scroll-mt-24 lg:col-span-7 bg-white p-7 sm:p-8 rounded-2xl border border-zinc-200">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-zinc-200">
              <div>
                <h2 className="text-2xl font-bold text-[#1E1B4B]">
                  Request Counseling or Send a Message
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                  Submit for an admission callback, or message us directly on
                  WhatsApp.
                </p>
              </div>
            </div>

            {callbackSent ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-[#1E1B4B]">
                  Callback Request Saved
                </h3>
                <p className="text-sm text-zinc-600 mt-2 max-w-md mx-auto">
                  Our Patna academic counselor will reach out shortly with
                  batch schedules and T-MAT details.
                </p>
                <button
                  type="button"
                  onClick={() => setCallbackSent(false)}
                  className="mt-5 px-5 py-2 rounded-lg bg-[#522871] hover:bg-[#3f1d58] text-white text-xs font-semibold transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-800 mb-1.5"
                    >
                      Student Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Enter student name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg focus:border-[#522871] focus:ring-2 focus:ring-[#522871]/15 outline-none text-sm text-zinc-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-mobile"
                      className="block text-xs font-semibold text-zinc-800 mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-mobile"
                      type="tel"
                      name="mobile"
                      placeholder="10-digit mobile number"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg focus:border-[#522871] focus:ring-2 focus:ring-[#522871]/15 outline-none text-sm text-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-course"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Target Batch / Inquiry Type
                  </label>
                  <select
                    id="contact-course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg focus:border-[#522871] focus:ring-2 focus:ring-[#522871]/15 outline-none text-sm text-zinc-900 bg-white"
                  >
                    <option value="Class 11 Studying (for Engineering)">
                      IIT-JEE (Class 11 · 2-Year Program)
                    </option>
                    <option value="Class 12 Studying (for Engineering)">
                      IIT-JEE (Class 12 · 1-Year Program)
                    </option>
                    <option value="Class 12 Pass (for Engineering)">
                      JEE Dropper / Repeater Batch
                    </option>
                    <option value="Class 11 Studying (for Medical)">
                      NEET-UG (Class 11 · 2-Year Program)
                    </option>
                    <option value="Class 12 Studying (for Medical)">
                      NEET-UG (Class 12 · 1-Year Program)
                    </option>
                    <option value="Class 12 Pass (for Medical)">
                      NEET Dropper / Repeater Batch
                    </option>
                    <option value="Class 10">
                      Foundation Wing (Classes 6–10)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Your Message or Question
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    placeholder="Ask about batch timings, demo classes, fee structure, or nearby hostels..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 border border-zinc-300 rounded-lg focus:border-[#522871] focus:ring-2 focus:ring-[#522871]/15 outline-none text-sm text-zinc-900 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-[#522871] hover:bg-[#3f1d58] text-white font-semibold py-2.5 px-5 rounded-lg transition-colors text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {submitting ? "Submitting..." : "Request Callback"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="flex-1 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-600/40 font-semibold py-2.5 px-5 rounded-lg transition-colors text-sm inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* 3-Step Campus Visit Guide */}
        <div className="mt-14 pt-12 border-t border-zinc-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-700">
                What Happens Next
              </span>
              <h2 id="campus-visit" className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-1 tracking-tight scroll-mt-24">
                Your Campus Visit &amp;{" "}
                <span className="font-serif italic text-[#522871]">
                  Counseling Flow
                </span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#F8F8FA] p-6 rounded-xl border border-zinc-200">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-white border border-zinc-200 text-[#522871]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-zinc-500">01</span>
              </div>
              <h3 className="font-bold text-[#1E1B4B] text-base mb-1.5">
                1-on-1 Academic Counseling
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                Meet faculty counselors to review your current board syllabus,
                target exam (JEE Main/Adv. or NEET-UG), and batch fit.
              </p>
            </div>

            <div className="bg-[#F8F8FA] p-6 rounded-xl border border-zinc-200">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-white border border-zinc-200 text-[#b72e2f]">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-zinc-500">02</span>
              </div>
              <h3 className="font-bold text-[#1E1B4B] text-base mb-1.5">
                Free Demo Class &amp; Module Review
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                Sit in a live Patna classroom session and inspect printed
                modules, Daily Practice Problems (DPPs), and CBT test labs.
              </p>
            </div>

            <div className="bg-[#F8F8FA] p-6 rounded-xl border border-zinc-200">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-white border border-zinc-200 text-[#1D4ED8]">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-zinc-500">03</span>
              </div>
              <h3 className="font-bold text-[#1E1B4B] text-base mb-1.5">
                T-MAT Scholarship &amp; Hostel Help
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                Book your{" "}
                <Link
                  href="/scholarship"
                  className="font-semibold text-[#522871] underline underline-offset-2"
                >
                  T-MAT test slot
                </Link>{" "}
                for up to 100% tuition waivers and get verified hostel options
                near Bajar Samiti.
              </p>
            </div>
          </div>
        </div>

        {/* Map + FAQs */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-bold text-[#1E1B4B] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#522871]" />
                <span>Locate Saketpuri Campus</span>
              </h2>
              <a
                href="https://maps.google.com/?q=Team+Excellent+Career+Institute+Saketpuri+Patna"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#522871] hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <iframe
              title="Team Excellent Career Institute Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d987.0497092879885!2d85.1745586266339!3d25.603191956602565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed59b5551402f9%3A0xe2541514fd06ba5a!2sTeam%20Excellent-%20Top%20%26%20Best%20Coaching%20in%20Patna%20for%20Class%2011th%2C%2012th%2C%20IIT%20JEE%20%26%20NEET!5e1!3m2!1sen!2sin!4v1755712045191!5m2!1sen!2sin"
              width="100%"
              height="360"
              className="rounded-2xl border border-zinc-200"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:col-span-5 bg-[#F8F8FA] rounded-2xl border border-zinc-200 p-6">
            <h2 id="faqs" className="text-xl font-bold text-[#1E1B4B] mb-4 scroll-mt-24">
              Quick Campus FAQs
            </h2>
            <div className="divide-y divide-zinc-200">
              {CAMPUS_FAQS.map((item) => (
                <details key={item.q} className="group py-3.5 first:pt-0 last:pb-0">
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
        </div>
      </div>
    </section>
  );
}

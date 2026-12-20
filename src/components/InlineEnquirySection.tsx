"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, PhoneCall, MapPin, Clock } from "lucide-react";
import { submitEnrollment } from "@/lib/enrollmentApi";
import { trackEvent } from "@/components/GoogleAnalytics";
import toast from "react-hot-toast";

const COURSES = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11 Studying (for Engineering)",
  "Class 11 Studying (for Medical)",
  "Class 12 Studying (for Engineering)",
  "Class 12 Studying (for Medical)",
  "Class 12 Pass (for Engineering)",
  "Class 12 Pass (for Medical)",
];

export default function InlineEnquirySection({
  defaultCourse = "",
  heading = "Enquiry & Free Demo Class Form",
}: {
  defaultCourse?: string;
  heading?: string;
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    course: defaultCourse,
    city: "",
    query: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !/^[6-9]\d{9}$/.test(formData.mobileNumber.trim()) || !formData.city.trim() || !formData.course) {
      toast.error("Please fill Name, 10-digit Mobile, City, and Target Course.");
      return;
    }

    try {
      setLoading(true);
      await submitEnrollment(formData);
      trackEvent("generate_lead", {
        course: formData.course,
        city: formData.city.trim(),
      });
      toast.success("Enquiry submitted successfully!");
      setSubmitted(true);
      setFormData({
        fullName: "",
        mobileNumber: "",
        email: "",
        course: defaultCourse,
        city: "",
        query: "",
      });
    } catch (error: unknown) {
      const err = error as { message?: string };
      toast.error(err?.message || "Failed to submit enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="enquiry-form"
      aria-labelledby="enquiry-form-heading"
      className="scroll-mt-24 w-full bg-[#F8F8FA] border-y border-zinc-200 py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#522871] bg-purple-100/70 px-3 py-1 rounded-full">
            Admissions &amp; Free Demo
          </span>
          <h2
            id="enquiry-form-heading"
            className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] tracking-tight"
          >
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Request batch timings, fee breakdowns, TE-MAT scholarship details, or a free demo class at our Patna campus.
          </p>

          <div className="space-y-3 pt-2 text-sm text-zinc-700">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#522871] shrink-0 mt-1" />
              <span>Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri, Patna 800016</span>
            </div>
            <div className="flex items-center gap-2.5">
              <PhoneCall className="w-4 h-4 text-[#522871] shrink-0" />
              <a href="tel:+919942000371" className="font-semibold text-[#522871] hover:underline">
                +91 9942000371 / +91 9942000372
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#522871] shrink-0" />
              <span>Monday – Saturday, 8:00 AM – 8:00 PM</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold text-[#1E1B4B]">Enquiry Received</h3>
              <p className="text-sm text-zinc-600">
                Our Patna admissions team will call you shortly with batch timings and demo class slots.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-5 py-2 rounded-lg border border-zinc-300 text-xs font-semibold text-[#1E1B4B] hover:border-[#522871]"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="inline-fullName" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="inline-fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Student full name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#522871]"
                />
              </div>

              <div>
                <label htmlFor="inline-mobile" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  id="inline-mobile"
                  type="tel"
                  required
                  maxLength={10}
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value.replace(/\D/g, "") })}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#522871]"
                />
              </div>

              <div>
                <label htmlFor="inline-city" className="block text-xs font-semibold text-zinc-700 mb-1">
                  City / Town *
                </label>
                <input
                  id="inline-city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g. Patna"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#522871]"
                />
              </div>

              <div>
                <label htmlFor="inline-course" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Target Course *
                </label>
                <select
                  id="inline-course"
                  required
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm bg-white focus:outline-none focus:border-[#522871]"
                >
                  <option value="">Select a course</option>
                  {COURSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="inline-query" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Message or Question (Optional)
                </label>
                <input
                  id="inline-query"
                  type="text"
                  value={formData.query}
                  onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                  placeholder="Ask about batch timings, fees, or demo class"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm focus:outline-none focus:border-[#522871]"
                />
              </div>

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#522871] hover:bg-[#3f1d58] text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {loading ? "Submitting..." : "Submit Enquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import {
  Send,
  CheckCircle2,
  X,
  ChevronDown,
  PhoneCall,
} from "lucide-react";
import { submitEnrollment } from "@/lib/enrollmentApi";
import { trackEvent } from "@/components/GoogleAnalytics";
import toast from "react-hot-toast";

interface EnrollmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialCourse?: string;
}

export default function EnrollmentForm({
  isOpen,
  onClose,
  initialCourse = "",
}: EnrollmentFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    course: "",
    city: "",
    query: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const courses = [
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

  const getFilteredCourses = () => {
    if (!initialCourse) return courses;
    const lower = initialCourse.toLowerCase();
    if (lower.includes("jee") || lower.includes("engineering")) {
      return [
        "Class 11 Studying (for Engineering)",
        "Class 12 Studying (for Engineering)",
        "Class 12 Pass (for Engineering)",
      ];
    } else if (lower.includes("neet") || lower.includes("medical")) {
      return [
        "Class 11 Studying (for Medical)",
        "Class 12 Studying (for Medical)",
        "Class 12 Pass (for Medical)",
      ];
    } else if (
      lower.includes("foundation") ||
      lower.includes("class 6") ||
      lower.includes("school")
    ) {
      return ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
    }
    return courses;
  };

  const filteredCourses = getFilteredCourses();

  const getThemeConfig = () => {
    const lower = initialCourse.toLowerCase();
    if (lower.includes("neet") || lower.includes("medical")) {
      return {
        accentBar: "bg-[#b72e2f]",
        eyebrow: "text-[#b72e2f]",
        focusClass: "focus:border-[#b72e2f] focus:ring-[#b72e2f]/15",
        btnClass: "bg-[#b72e2f] hover:bg-[#962526]",
      };
    }
    if (
      lower.includes("foundation") ||
      lower.includes("class 6") ||
      lower.includes("school")
    ) {
      return {
        accentBar: "bg-[#1D4ED8]",
        eyebrow: "text-[#1D4ED8]",
        focusClass: "focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15",
        btnClass: "bg-[#1D4ED8] hover:bg-[#1E40AF]",
      };
    }
    return {
      accentBar: "bg-[#522871]",
      eyebrow: "text-[#522871]",
      focusClass: "focus:border-[#522871] focus:ring-[#522871]/15",
      btnClass: "bg-[#522871] hover:bg-[#3f1d58]",
    };
  };

  const theme = getThemeConfig();

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setLoading(false);
      setFieldErrors({});
      setFormData((prev) => ({
        ...prev,
        course: "",
      }));
    }
  }, [isOpen, initialCourse]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nameRegex = /^[a-zA-Z\s]{3,50}$/;
    const mobileRegex = /^\d{10}$/;
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    const cityRegex = /^[a-zA-Z\s]{2,50}$/;

    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required.";
    } else if (!nameRegex.test(formData.fullName.trim())) {
      errors.fullName = "Use 3–50 letters only.";
    }

    if (!formData.mobileNumber.trim()) {
      errors.mobileNumber = "Mobile number is required.";
    } else if (!mobileRegex.test(formData.mobileNumber.trim())) {
      errors.mobileNumber = "Enter a valid 10-digit number.";
    }

    if (formData.email.trim() && !emailRegex.test(formData.email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    if (!formData.city.trim()) {
      errors.city = "City is required.";
    } else if (!cityRegex.test(formData.city.trim())) {
      errors.city = "Use letters only (2–50 chars).";
    }

    if (!formData.course) {
      errors.course = "Please select a target course.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      toast.error("Please check the highlighted fields");
      return;
    }

    try {
      setLoading(true);
      await submitEnrollment(formData);
      trackEvent("generate_lead", {
        course: formData.course,
        city: formData.city.trim(),
      });
      toast.success("Enrollment submitted successfully!");
      setSubmitted(true);
      setFieldErrors({});
      setFormData({
        fullName: "",
        mobileNumber: "",
        email: "",
        course: "",
        city: "",
        query: "",
      });
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error("Enrollment error:", error);
      toast.error(
        err?.message || "Failed to submit enrollment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const inputBaseClass = `w-full px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 transition-colors ${theme.focusClass}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-zinc-900/45 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-xl border border-zinc-200 overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className={`h-1.5 w-full ${theme.accentBar}`} />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-5 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg p-1.5 transition-colors"
          aria-label="Close enrollment dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-8 sm:p-10 text-center">
            <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-5 border border-emerald-200">
              <CheckCircle2 className="w-7 h-7 text-emerald-700" />
            </div>
            <h2
              id="enroll-modal-title"
              className="text-2xl font-bold text-[#1E1B4B] mb-2"
            >
              Application Received
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mb-6 leading-relaxed max-w-md mx-auto">
              Our Saketpuri, Patna admission desk will call you shortly with
              batch timings, fee details, and TE-MAT dates.
            </p>
            <button
              type="button"
              onClick={onClose}
              className={`px-8 py-2.5 ${theme.btnClass} text-white rounded-lg font-semibold text-sm transition-colors`}
            >
              Close
            </button>
          </div>
        ) : (
          <div className="p-6 sm:p-7">
            <div className="pr-8 pb-5 border-b border-zinc-200">
              <span
                className={`text-[11px] font-bold uppercase tracking-widest ${theme.eyebrow}`}
              >
                Patna Admission Desk · 2026–27
              </span>
              <h2
                id="enroll-modal-title"
                className="text-xl sm:text-2xl font-bold text-[#1E1B4B] mt-1 tracking-tight"
              >
                Batch Enrollment &amp; Counseling
              </h2>
              <p className="text-zinc-600 text-xs sm:text-sm mt-1">
                Submit student details for batch schedules, fee structure, and
                scholarship dates.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="pt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enroll-fullName"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Student Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="enroll-fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter student name"
                    className={inputBaseClass}
                    required
                  />
                  {fieldErrors.fullName && (
                    <p className="text-[11px] text-red-600 mt-1">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enroll-mobileNumber"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    id="enroll-mobileNumber"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className={inputBaseClass}
                    required
                  />
                  {fieldErrors.mobileNumber && (
                    <p className="text-[11px] text-red-600 mt-1">
                      {fieldErrors.mobileNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enroll-email"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Email Address{" "}
                    <span className="text-zinc-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    id="enroll-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    className={inputBaseClass}
                  />
                  {fieldErrors.email && (
                    <p className="text-[11px] text-red-600 mt-1">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enroll-city"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    City <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="enroll-city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Patna"
                    className={inputBaseClass}
                    required
                  />
                  {fieldErrors.city && (
                    <p className="text-[11px] text-red-600 mt-1">
                      {fieldErrors.city}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enroll-course"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Target Course <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="enroll-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      className={`${inputBaseClass} pr-9 appearance-none cursor-pointer`}
                      required
                    >
                      <option value="" disabled>
                        Select class / target batch
                      </option>
                      {filteredCourses.map((course, idx) => (
                        <option key={idx} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {fieldErrors.course && (
                    <p className="text-[11px] text-red-600 mt-1">
                      {fieldErrors.course}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enroll-query"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Questions or Batch Preference{" "}
                    <span className="text-zinc-500 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="enroll-query"
                    name="query"
                    value={formData.query}
                    onChange={handleChange}
                    placeholder="Optional notes (e.g. morning/evening batch, hostel info)..."
                    rows={2}
                    className={`${inputBaseClass} resize-none`}
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-600">
                  <PhoneCall className="w-3.5 h-3.5 text-zinc-500" />
                  Helpline: +91 9942000371
                </span>

                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Submit Enrollment Form"
                  className={`w-full sm:w-auto px-6 py-2.5 ${theme.btnClass} text-white rounded-lg font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60`}
                >
                  {loading ? (
                    <span className="h-4 w-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

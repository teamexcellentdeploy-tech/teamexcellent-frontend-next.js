"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { submitEnrollment, submitTematRegistration } from "@/lib/enrollmentApi";

const classes = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11 (Engineering)",
  "Class 11 (Medical)",
  "Class 12 (Engineering)",
  "Class 12 (Medical)",
  "Class 12 Pass (Engineering)",
  "Class 12 Pass (Medical)",
];

const fieldClass =
  "mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-2.5 py-2 text-base text-zinc-900 focus:border-[#522871] focus:outline-none focus:ring-2 focus:ring-[#522871]/20 sm:mt-1.5 sm:px-3 sm:py-2.5";

export default function TematRegistrationFields({
  className,
  onSuccess,
  source,
}: {
  className: string;
  onSuccess: () => void;
  source: "Popup" | "Landing Page";
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const fields = new FormData(event.currentTarget);
    const fullName = String(fields.get("fullName") ?? "").trim();
    const mobileNumber = String(fields.get("mobileNumber") ?? "").trim();
    const city = String(fields.get("city") ?? "").trim();
    const currentClass = String(fields.get("currentClass") ?? "");
    const email = String(fields.get("email") ?? "").trim();

    if (!/^[a-zA-Z\s]{3,50}$/.test(fullName)) {
      setError("Enter a name with 3 to 50 letters.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^[a-zA-Z\s]{2,50}$/.test(city)) {
      setError("Enter a city name with 2 to 50 letters.");
      return;
    }
    if (email && !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const registration = { fullName, mobileNumber, city, email, currentClass };
      if (source === "Landing Page") {
        await submitTematRegistration(registration);
      } else {
        await submitEnrollment({
          ...registration,
          course: "TE-MAT (" + currentClass + ")",
          query: "Registered through TE-MAT Scholarship Popup",
        });
      }
    } catch (error) {
      console.error("TE-MAT registration failed:", error);
      setError("We couldn’t complete your registration. Please try again.");
      setLoading(false);
      return;
    }

    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-4 sm:gap-y-3.5">
        <label className="text-sm font-medium">
          Full name
          <input name="fullName" autoComplete="name" maxLength={50} required className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Mobile number
          <input name="mobileNumber" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} required className={fieldClass} />
        </label>
        <label className="col-span-2 text-sm font-medium">
          Current class
          <select name="currentClass" defaultValue="" required className={fieldClass}>
            <option value="" disabled>Select class</option>
            {classes.map((currentClass) => (
              <option key={currentClass} value={currentClass}>{currentClass}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          City
          <input name="city" autoComplete="address-level2" maxLength={50} required className={fieldClass} />
        </label>
        <label className="text-sm font-medium">
          Email <span className="font-normal text-zinc-500">(optional)</span>
          <input name="email" type="email" autoComplete="email" className={fieldClass} />
        </label>
      </div>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="min-h-11 w-full rounded-lg bg-[#522871] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#43205d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#522871] disabled:opacity-60"
      >
        {loading ? "Registering…" : "Register for TE-MAT"}
      </button>
    </form>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "TE-MAT Registration Confirmed",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function TematThankYouPage() {
  return (
    <main className="grid flex-1 place-items-center px-5 py-12 sm:py-20">
      <section aria-labelledby="thank-you-heading" className="w-full max-w-xl rounded-2xl border border-[#e8dfed] bg-white p-6 shadow-[0_12px_36px_rgba(53,22,75,0.07)] sm:p-10">
        <CircleCheck className="size-9 text-[#522871]" aria-hidden="true" />
        <h1 id="thank-you-heading" className="mt-4 text-3xl font-extrabold tracking-tight text-[#321747] sm:text-4xl">
          Thank you for registering
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
          We’ve received your TE-MAT registration. Our admissions team will call the mobile number you provided to confirm your test date, venue, and reporting time.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href="/scholarship" className="rounded-lg bg-[#522871] px-4 py-3 text-sm font-semibold text-white hover:bg-[#43205d]">
            View scholarship details
          </Link>
          <a href="tel:+919942000371" className="text-sm font-semibold text-[#522871] hover:underline">Call admissions</a>
        </div>
      </section>
    </main>
  );
}

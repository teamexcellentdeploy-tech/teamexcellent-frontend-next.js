import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CampaignForm from "./CampaignForm";

export const metadata: Metadata = {
  title: "TE-MAT Scholarship Test Registration",
  description: "Register for the free TE-MAT Scholarship Test in Patna for a chance to earn up to 100% off tuition.",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function TematLandingPage() {
  return (
    <main className="mx-auto grid w-full max-w-[72rem] gap-6 px-5 py-7 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-6 lg:py-14">
      <section aria-labelledby="te-mat-heading" className="lg:col-start-1 lg:row-start-1">
        <p className="text-xs font-bold uppercase tracking-widest text-[#522871]">TE-MAT Scholarship Test</p>
        <h1 id="te-mat-heading" className="mt-2 text-[2.25rem] font-extrabold leading-[1.1] tracking-tight text-[#271137] sm:text-5xl lg:text-[3.5rem]">
          Earn up to 100%<br className="hidden lg:block" /> off tuition
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-700 sm:text-base">
          Take the free scholarship test in Patna for IIT-JEE, NEET-UG, and Classes 6–10 Foundation coaching.
        </p>
      </section>

      <section aria-labelledby="te-mat-form-heading" className="self-start rounded-2xl border border-[#e8dfed] bg-white p-4 shadow-[0_12px_36px_rgba(53,22,75,0.07)] sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-7">
        <h2 id="te-mat-form-heading" className="text-xl font-bold tracking-tight text-[#321747] sm:text-2xl">Register for the test</h2>
        <p className="mb-4 mt-1 text-sm text-zinc-600">Our admissions team will call you to confirm your test slot.</p>
        <CampaignForm />
      </section>

      <figure className="overflow-hidden rounded-2xl border border-[#e8dfed] bg-white lg:col-start-1 lg:row-start-2">
        <Image
          src="/Neetresult.webp"
          alt="Team Excellent NEET achievers wearing their institute uniforms"
          width={1536}
          height={1024}
          sizes="(min-width: 1280px) 575px, (min-width: 1024px) 50vw, calc(100vw - 2.5rem)"
          className="h-auto w-full"
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#e8dfed] px-4 py-3 text-sm sm:px-5">
          <span className="font-semibold text-[#321747]">Team Excellent NEET achievers</span>
          <Link href="/result/neet" className="font-semibold text-[#522871] hover:underline">View NEET results</Link>
        </figcaption>
      </figure>
    </main>
  );
}

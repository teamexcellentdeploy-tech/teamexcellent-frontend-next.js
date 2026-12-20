import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import TeamExcellent from "@/assets/TeamExcellent.webp";
import { tematMetaPixelId } from "@/lib/tematCampaignTracking";
import CampaignTracking from "./CampaignTracking";

export default function CampaignLayout({ children }: { children: ReactNode }) {
  return (
    <div id="te-mat-campaign" className="flex min-h-screen flex-col bg-[#faf8fc]">
      <CampaignTracking />
      {tematMetaPixelId && (
        <noscript>
          <Image
            src={`https://www.facebook.com/tr?id=${tematMetaPixelId}&ev=PageView&noscript=1`}
            alt=""
            width={1}
            height={1}
            loading="eager"
            unoptimized
            style={{ display: "none" }}
          />
        </noscript>
      )}
      <header className="border-b border-[#e8dfed] bg-white">
        <nav aria-label="Campaign navigation" className="mx-auto flex max-w-[72rem] items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link href="/" aria-label="Team Excellent Career Institute home" className="inline-flex min-w-0 items-center">
            <Image src={TeamExcellent} alt="" sizes="(min-width: 640px) 192px, 160px" className="h-auto w-40 sm:w-48" />
          </Link>
          <a href="tel:+919942000371" className="shrink-0 whitespace-nowrap text-right text-xs font-semibold text-[#522871] hover:underline sm:text-sm">
            +91 99420 00371
          </a>
        </nav>
      </header>
      {children}
      <footer className="mt-auto border-t border-[#e8dfed]">
        <div className="mx-auto flex max-w-[72rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 text-xs text-zinc-600 sm:px-8">
          <span>Team Excellent Career Institute · Saketpuri, Patna</span>
          <Link href="/privacy-policy" className="text-[#522871] hover:underline">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}

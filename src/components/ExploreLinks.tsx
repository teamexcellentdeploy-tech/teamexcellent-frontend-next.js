"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  SUCCESS_STORIES,
  type SuccessStoryEntry,
} from "@/lib/successStoriesData";

function getStoryPool(currentPath: string): SuccessStoryEntry[] {
  const hasJee = currentPath.includes("jee");
  const hasNeet = currentPath.includes("neet") || currentPath.includes("medical");
  const isJeeOnly = hasJee && !hasNeet;
  const isNeetOnly = hasNeet && !hasJee;

  return SUCCESS_STORIES.filter((s) => {
    if (s.path === currentPath) return false;
    if (isJeeOnly) return s.exam === "IIT-JEE";
    if (isNeetOnly) return s.exam === "NEET-UG";
    return true;
  });
}

function pickInitialFourStories(currentPath: string): SuccessStoryEntry[] {
  const pool = getStoryPool(currentPath);
  if (pool.length <= 4) return pool;

  let hash = 0;
  for (let i = 0; i < currentPath.length; i++) {
    hash = (hash * 31 + currentPath.charCodeAt(i)) >>> 0;
  }

  const start = hash % pool.length;
  const selected: SuccessStoryEntry[] = [];
  for (let i = 0; i < 4; i++) {
    selected.push(pool[(start + i) % pool.length]);
  }
  return selected;
}

function pickRandomFourStories(currentPath: string): SuccessStoryEntry[] {
  const pool = [...getStoryPool(currentPath)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 4);
}

function InlineLink({
  to,
  currentPath,
  children,
}: {
  to: string;
  currentPath: string;
  children: React.ReactNode;
}) {
  if (currentPath === to) {
    return <span className="font-medium text-zinc-800">{children}</span>;
  }

  return (
    <Link
      href={to}
      className="text-zinc-700 underline decoration-zinc-300 underline-offset-2 hover:text-[#522871] hover:decoration-[#522871] transition-colors"
    >
      {children}
    </Link>
  );
}

export default function ExploreLinks() {
  const currentPath = usePathname() || "/";
  const [featuredStories, setFeaturedStories] = useState<SuccessStoryEntry[]>(
    () => pickInitialFourStories(currentPath)
  );

  useEffect(() => {
    setFeaturedStories(pickRandomFourStories(currentPath));
  }, [currentPath]);

  return (
    <section
      aria-label="Institute Programs and Student Resources"
      className="w-full bg-[#F8F8FA] border-t border-zinc-200 px-6 py-8"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {currentPath !== "/success-stories" && (
          <div>
            <div className="flex items-center justify-between gap-4 mb-3">
              <h2 className="text-sm font-bold text-[#1E1B4B] uppercase tracking-wider">
                Student Success Stories
              </h2>
              <Link
                href="/success-stories"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#522871] hover:underline"
              >
                All {SUCCESS_STORIES.length} Stories
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredStories.map((story) => (
                <Link
                  key={story.slug}
                  href={story.path}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm hover:border-[#522871]/40 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200">
                        <Image
                          src={story.image}
                          alt={`${story.studentName} — ${story.collegeAlternateName}`}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <span className="inline-block rounded-md bg-purple-50 border border-purple-100 px-2 py-0.5 text-[10px] font-semibold text-[#522871] truncate max-w-full">
                          {story.exam}
                        </span>
                        <h3 className="text-base font-bold text-[#1E1B4B] mt-1.5 leading-snug group-hover:text-[#522871] transition-colors">
                          {story.studentName}
                        </h3>
                        <p className="text-xs font-medium text-zinc-600 truncate mt-0.5">
                          {story.collegeAlternateName}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed mt-3 line-clamp-2">
                      {story.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-[#522871]">
                    <span>Read full story</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2.5 text-xs leading-relaxed text-zinc-600">
        <p>
          <span className="font-semibold text-zinc-800">
            Team Excellent Career Institute, Patna
          </span>{" "}
          runs classroom batches at Saketpuri and Bajar Samiti for engineering,
          medical, and school students. Engineering aspirants can enroll in our
          2-year{" "}
          <InlineLink to="/iit-jee-coaching-in-patna" currentPath={currentPath}>
            IIT JEE coaching in Patna
          </InlineLink>
          ,{" "}
          <InlineLink to="/jee-main-coaching-in-patna" currentPath={currentPath}>
            JEE Main coaching
          </InlineLink>
          ,{" "}
          <InlineLink
            to="/jee-advanced-coaching-in-patna"
            currentPath={currentPath}
          >
            JEE Advanced coaching
          </InlineLink>
          , integrated{" "}
          <InlineLink to="/jee-coaching-in-patna" currentPath={currentPath}>
            Class 12 JEE preparation
          </InlineLink>
          , or the 1-year{" "}
          <InlineLink
            to="/jee-dropper-coaching-in-patna"
            currentPath={currentPath}
          >
            JEE dropper batch
          </InlineLink>
          . Medical aspirants train through our{" "}
          <InlineLink to="/neet-coaching-in-patna" currentPath={currentPath}>
            NEET coaching in Patna
          </InlineLink>
          ,{" "}
          <InlineLink to="/neet-class-12-in-patna" currentPath={currentPath}>
            Class 12 NEET coaching
          </InlineLink>
          , and{" "}
          <InlineLink
            to="/neet-dropper-coaching-in-patna"
            currentPath={currentPath}
          >
            NEET dropper batch
          </InlineLink>
          , while school students build core concepts in{" "}
          <InlineLink to="/class-6-to-10" currentPath={currentPath}>
            Classes 6–10 foundation coaching
          </InlineLink>
          .
        </p>

        <p>
          Students and parents can review{" "}
          <InlineLink to="/result" currentPath={currentPath}>
            verified results and toppers
          </InlineLink>
          , read{" "}
          <InlineLink to="/blogs" currentPath={currentPath}>
            preparation articles and study guides
          </InlineLink>
          , learn more{" "}
          <InlineLink to="/about" currentPath={currentPath}>
            about our Patna faculty and campus
          </InlineLink>
          , or{" "}
          <InlineLink to="/contact" currentPath={currentPath}>
            contact our admission desk
          </InlineLink>{" "}
          for{" "}
          <InlineLink to="/admission" currentPath={currentPath}>
            admissions
          </InlineLink>{" "}
          and the{" "}
          <InlineLink to="/scholarship" currentPath={currentPath}>
            TE-MAT scholarship test
          </InlineLink>
          . Diagnostic practice resources include the{" "}
          <InlineLink to="/rank-predictor" currentPath={currentPath}>
            JEE &amp; NEET Rank Predictor
          </InlineLink>
          ,{" "}
          <InlineLink to="/college-predictor" currentPath={currentPath}>
            College Predictor
          </InlineLink>
          , and{" "}
          <InlineLink to="/test-series" currentPath={currentPath}>
            NTA CBT mock test series
          </InlineLink>
          .
        </p>
        </div>
      </div>
    </section>
  );
}

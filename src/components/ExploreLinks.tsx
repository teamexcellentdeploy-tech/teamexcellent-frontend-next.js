"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

  return (
    <section
      aria-label="Institute Programs and Student Resources"
      className="w-full bg-[#F8F8FA] border-t border-zinc-200 px-6 py-7"
    >
      <div className="max-w-7xl mx-auto space-y-2.5 text-xs leading-relaxed text-zinc-600">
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
            T-MAT scholarship test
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
    </section>
  );
}

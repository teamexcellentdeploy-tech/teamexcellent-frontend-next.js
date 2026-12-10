"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { JEE_ACHIEVERS } from "@/lib/toppersData";

interface SlideItem {
  id: "jee" | "neet";
  label: string;
}

const SLIDES: SlideItem[] = [
  {
    id: "jee",
    label: "IIT-JEE Results",
  },
  {
    id: "neet",
    label: "NEET UG Results",
  },
];

export default function ResultHeroCarousel({
  defaultSlide = "jee",
}: {
  defaultSlide?: "jee" | "neet";
}) {
  const initialIndex = defaultSlide === "neet" ? 1 : 0;
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isPaused, setIsPaused] = useState(false);
  const [loadAllSlides, setLoadAllSlides] = useState(initialIndex === 1);

  const featuredJee = JEE_ACHIEVERS.slice(0, 8);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setLoadAllSlides(true);
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const goToPrev = () => {
    setLoadAllSlides(true);
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToNext = () => {
    setLoadAllSlides(true);
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Student Result Highlights"
    >
      {/* Main Carousel Frame */}
      <div className="relative w-full overflow-hidden rounded-2xl bg-white border border-zinc-200 shadow-sm">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {/* Slide 1: IIT-JEE Purple-Shirt Achievers Collage */}
          <div className="w-full shrink-0 relative">
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] bg-[#F8F8FA] p-3 sm:p-4 flex flex-col justify-between">
              <div className="grid grid-cols-4 gap-2 sm:gap-2.5 flex-1 min-h-0">
                {featuredJee.map((student, idx) => (
                  <div
                    key={student.image}
                    className="relative rounded-lg overflow-hidden bg-white border border-zinc-200 flex flex-col"
                  >
                    <div className="relative flex-1 min-h-0 bg-purple-50/40">
                      <Image
                        src={student.image}
                        alt={`${student.name} - ${student.college}`}
                        fill
                        quality={70}
                        priority={initialIndex === 0 && idx < 2}
                        loading={initialIndex === 0 ? "eager" : "lazy"}
                        sizes="(max-width: 640px) 84px, 130px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="bg-[#522871] text-white px-1.5 py-1 text-center">
                      <div className="text-[9px] sm:text-[10px] font-bold truncate leading-tight">
                        {student.name}
                      </div>
                      <div className="text-[8px] sm:text-[9px] text-purple-100 truncate leading-tight">
                        {student.college}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Slide 2: NEET-UG Purple-Shirt Group Photo */}
          <div className="w-full shrink-0 relative">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#F8F8FA]">
              {(loadAllSlides || activeIndex === 1) && (
                <Image
                  src="/Neetresult.webp"
                  alt="Team Excellent Career Institute Patna NEET UG Toppers and Results"
                  fill
                  priority={initialIndex === 1}
                  fetchPriority={initialIndex === 1 ? "high" : "low"}
                  loading={initialIndex === 1 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 560px"
                  className="object-contain"
                />
              )}
            </div>
          </div>
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous result slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border border-zinc-200 text-[#1E1B4B] hover:bg-[#522871] hover:text-white hover:border-[#522871] flex items-center justify-center shadow-xs transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next result slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border border-zinc-200 text-[#1E1B4B] hover:bg-[#522871] hover:text-white hover:border-[#522871] flex items-center justify-center shadow-xs transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Slide Switcher Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-white border-t border-zinc-200">
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                  activeIndex === idx
                    ? slide.id === "jee"
                      ? "bg-[#522871] text-white"
                      : "bg-[#b72e2f] text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {slide.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            {SLIDES.map((slide, idx) => (
              <span
                key={slide.id}
                className={`h-1.5 rounded-full transition-all ${
                  activeIndex === idx
                    ? "w-5 bg-[#522871]"
                    : "w-1.5 bg-zinc-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

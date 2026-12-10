"use client";

import React, { useState, useRef, useEffect } from "react";
import { Star } from "lucide-react";
import { fetchApprovedReviews, type ReviewItem } from "@/lib/reviewApi";

interface DisplayTestimonial {
  name: string;
  review: string;
  rating: number;
  date?: string;
}

const fallbackTestimonials: DisplayTestimonial[] = [
  {
    name: "Arvind Yadav",
    review:
      "Very good coaching, all teachers are very good and cooperative with students and give their best to explain every chapter and concept.",
    rating: 5,
    date: "Recent",
  },
  {
    name: "Aniket Kumar",
    review:
      "The instructors are knowledgeable and engaging. The structured curriculum and regular assessments ensure thorough understanding of the subjects.",
    rating: 5,
    date: "Verified Student",
  },
  {
    name: "Pc Volt",
    review:
      "Students can study here with dedicated doubt support, AC classrooms, water cooler, library, and study room facilities.",
    rating: 5,
    date: "Verified Student",
  },
  {
    name: "Sambhu Kr",
    review:
      "Excellent JEE coaching in Patna. The classroom atmosphere is focused and supportive for competitive exam preparation.",
    rating: 5,
    date: "Verified Student",
  },
  {
    name: "Aadarsh Kumar",
    review:
      "Visited the Bajar Samiti Patna campus; classrooms are clean and well maintained, and the teachers are experienced for JEE and NEET.",
    rating: 5,
    date: "Verified Student",
  },
];

export default function Testimonials({
  initialReviews,
}: {
  initialReviews?: ReviewItem[];
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [reviews, setReviews] = useState<DisplayTestimonial[]>(
    initialReviews && initialReviews.length > 0
      ? initialReviews.map((r) => ({
          name: r.name,
          review: r.review,
          rating: r.rating,
          date: new Date(r.createdAt).toLocaleDateString("en-IN"),
        }))
      : fallbackTestimonials
  );
  const stopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (initialReviews && initialReviews.length > 0) return;
    const loadReviews = async () => {
      try {
        const data = await fetchApprovedReviews();
        if (data?.success && data.reviews?.length > 0) {
          setReviews(
            data.reviews.map((r: ReviewItem) => ({
              name: r.name,
              review: r.review,
              rating: r.rating,
              date: new Date(r.createdAt).toLocaleDateString("en-IN"),
            }))
          );
        }
      } catch (error) {
        console.error("Failed to load reviews:", error);
      }
    };
    loadReviews();
  }, [initialReviews]);

  const visibleReviews = reviews.slice(0, 8);
  const duplicatedTestimonials = [...visibleReviews, ...visibleReviews];

  const handleMouseMove = () => {
    setIsPaused(false);
    if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
    stopTimeoutRef.current = setTimeout(() => {
      setIsPaused(true);
    }, 150);
  };

  const handleMouseLeave = () => {
    if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
    setIsPaused(false);
  };

  useEffect(() => {
    return () => {
      if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
    };
  }, []);

  return (
    <section className="w-full bg-[#F8F8FA] py-20 overflow-hidden border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
            Student Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mt-2 tracking-tight">
            What Students{" "}
            <span className="font-serif italic text-[#522871]">Say</span>
          </h2>
        </div>
        <p className="text-zinc-600 text-sm sm:text-base max-w-md">
          Verified reviews from classroom students and parents in Patna.
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        <div
          className="flex gap-5 py-2 px-3 animate-marquee"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            width: "fit-content",
            animationDuration: "45s",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="w-[300px] sm:w-[420px] flex-shrink-0 bg-white p-6 rounded-xl border border-zinc-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#522871] text-white rounded-lg flex items-center justify-center font-bold text-base shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 text-sm">
                      {testimonial.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                      {testimonial.date && (
                        <span className="text-xs text-zinc-600 ml-2">
                          {testimonial.date}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

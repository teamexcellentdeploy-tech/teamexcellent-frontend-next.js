"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  User,
  ArrowRight,
  Clock,
  BookOpen,
  Search,
} from "lucide-react";
import { fetchPublishedBlogs } from "@/lib/blogApi";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RotatingText from "@/components/RotatingText";
import ExploreLinks from "@/components/ExploreLinks";

export default function Blogs() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setSearchQuery(q);
  }, []);

  useEffect(() => {
    loadBlogs();
  }, [currentPage]);

  const loadBlogs = async () => {
    try {
      setLoading(true);
      const data = await fetchPublishedBlogs(currentPage, 9);
      setBlogs(data.blogs || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Error loading blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    blogs.forEach((b) => {
      if (b.categories) {
        String(b.categories)
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean)
          .forEach((c) => set.add(c));
      }
    });
    return Array.from(set);
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchesCategory =
        selectedCategory === "All" ||
        String(b.categories || "")
          .toLowerCase()
          .includes(selectedCategory.toLowerCase());
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        String(b.title || "").toLowerCase().includes(q) ||
        String(b.excerpt || "").toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [blogs, selectedCategory, searchQuery]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getReadingTime = (description: string) => {
    const text = (description || "").replace(/<[^>]*>/g, "");
    const words = text.split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  };

  const createExcerpt = (description: string, maxLength = 135) => {
    const text = (description || "").replace(/<[^>]*>/g, "");
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return (
    <>
      <Navbar />

      {/* Editorial Header Band */}
      <section className="w-full bg-[#FAFAFA] border-b border-zinc-200 pt-36 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Academic Journal &amp; Exam Guides
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#1E1B4B] mt-2 tracking-tight">
                Insights &amp;{" "}
                <RotatingText
                  texts={[
                    "Study Guides",
                    "JEE Preparation Tips",
                    "NEET Strategy Guides",
                    "Exam Updates Patna",
                  ]}
                  effect="slide"
                  direction="up"
                  highlight={true}
                  highlightColor="#522871"
                  staggerFrom="last"
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                  rotationInterval={2200}
                />
              </h1>
              <p className="text-zinc-600 text-base sm:text-lg mt-3 max-w-2xl">
                Preparation strategies, exam schedules, and subject breakdowns
                from our Patna JEE and NEET faculty.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-300 rounded-lg text-sm text-zinc-800 placeholder-zinc-400 focus:border-[#522871] focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors border ${
                    selectedCategory === cat
                      ? "bg-[#522871] text-white border-[#522871]"
                      : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Articles Grid */}
      <main className="w-full bg-white py-14 px-6 min-h-[55vh]">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="bg-[#F8F8FA] rounded-xl border border-zinc-200 overflow-hidden animate-pulse"
                >
                  <div className="aspect-[16/10] bg-zinc-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-zinc-200 rounded w-1/3" />
                    <div className="h-6 bg-zinc-200 rounded w-5/6" />
                    <div className="h-4 bg-zinc-200 rounded w-full" />
                    <div className="h-4 bg-zinc-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="text-center py-20 bg-[#F8F8FA] rounded-xl border border-zinc-200">
              <BookOpen className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
              <p className="text-lg font-semibold text-[#1E1B4B]">
                No matching articles found
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                Try clearing your search filter or check back soon for new
                guides.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {filteredBlogs.map((blog) => (
                  <Link
                    key={blog._id}
                    href={`/blogs/${blog.permalink}`}
                    className="group block h-full"
                  >
                    <article className="bg-white rounded-xl border border-zinc-200 hover:border-[#522871]/50 transition-colors overflow-hidden h-full flex flex-col">
                      {/* Cover Image */}
                      {blog.featuredImage ? (
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#F8F8FA] border-b border-zinc-200">
                          <img
                            src={blog.featuredImage}
                            alt={`Cover image for ${blog.title}`}
                            width={640}
                            height={400}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                            onError={(e) => {
                              (e.currentTarget as HTMLElement).style.display =
                                "none";
                              (
                                e.currentTarget as HTMLElement
                              ).parentElement!.innerHTML =
                                '<div class="w-full h-full flex items-center justify-center bg-[#F4F2F8] text-[#522871] font-semibold text-sm">Team Excellent Article</div>';
                            }}
                          />
                        </div>
                      ) : (
                        <div className="relative aspect-[16/10] bg-[#F4F2F8] border-b border-zinc-200 flex items-center justify-center">
                          <BookOpen className="w-10 h-10 text-[#522871]/50" />
                        </div>
                      )}

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        {blog.categories && (
                          <div className="mb-3">
                            <span className="inline-block px-2.5 py-1 text-[11px] font-semibold text-[#522871] bg-purple-50 border border-purple-200 rounded-md">
                              {blog.categories}
                            </span>
                          </div>
                        )}

                        <h2 className="text-lg sm:text-xl font-bold text-[#1E1B4B] mb-2.5 line-clamp-2 group-hover:text-[#522871] transition-colors leading-snug">
                          {blog.title}
                        </h2>

                        <p className="text-zinc-600 text-sm mb-5 line-clamp-3 flex-1 leading-relaxed">
                          {blog.excerpt || createExcerpt(blog.description)}
                        </p>

                        <div className="pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {formatDate(blog.datePosted)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {getReadingTime(blog.description)}
                            </span>
                          </div>

                          {blog.authorName && (
                            <span className="inline-flex items-center gap-1 text-[#522871] font-semibold">
                              <User className="w-3.5 h-3.5" />
                              {blog.authorName}
                            </span>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-zinc-100">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#522871] group-hover:gap-2.5 transition-all">
                            Read article <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg bg-white border border-zinc-300 text-zinc-700 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#522871] hover:text-white hover:border-[#522871] transition-colors"
                  >
                    Previous
                  </button>

                  <span className="px-4 py-2 text-sm text-zinc-600 font-semibold">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg bg-white border border-zinc-300 text-zinc-700 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#522871] hover:text-white hover:border-[#522871] transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <ExploreLinks />
      <Footer />
    </>
  );
}

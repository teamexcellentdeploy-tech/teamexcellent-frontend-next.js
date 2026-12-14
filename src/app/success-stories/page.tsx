import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, GraduationCap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExploreLinks from "@/components/ExploreLinks";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { SITE_URL, buildPageGraph, buildPageMetadata } from "@/lib/seo";
import { SUCCESS_STORIES } from "@/lib/successStoriesData";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Success Stories | IIT-JEE & NEET Selections | Team Excellent",
  description:
    "Read IIT-JEE and NEET UG student success stories from Team Excellent Career Institute in Patna, featuring selections at IITs, NITs, AIIMS, and government medical colleges.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  const itemListNode = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/success-stories#list`,
    name: "Team Excellent Student Success Stories",
    numberOfItems: SUCCESS_STORIES.length,
    itemListElement: SUCCESS_STORIES.map((story, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Article",
        "@id": `${SITE_URL}${story.path}#article`,
        url: `${SITE_URL}${story.path}`,
        headline: story.headline,
      },
    })),
  };

  const nodes = buildPageGraph({
    path: "/success-stories",
    title: "Student Success Stories",
    description:
      "IIT-JEE and NEET UG student success stories from Team Excellent Career Institute in Patna.",
    webPageType: "CollectionPage",
    mainEntity: { "@id": `${SITE_URL}/success-stories#list` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Success Stories", path: "/success-stories" },
    ],
    extraNodes: [itemListNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Navbar />

      <main id="main-content" className="min-h-screen bg-white">
        <section className="pt-32 lg:pt-36 pb-14 px-6 bg-[#F8F8FA] border-b border-zinc-200">
          <div className="max-w-5xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#522871]">
              <Award className="w-3.5 h-3.5" />
              Student Success Stories · Patna
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#1E1B4B] mt-4 tracking-tight">
              Success Stories
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg mt-4 max-w-2xl leading-relaxed">
              Celebrating classroom students from Team Excellent Career Institute in Patna who secured seats at IITs, NITs, AIIMS, and government medical colleges.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                href="/result/jee"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-zinc-200 text-sm font-semibold text-zinc-800 hover:border-[#522871]/50 hover:text-[#522871] transition"
              >
                Explore IIT-JEE Results
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/result/neet"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-zinc-200 text-sm font-semibold text-zinc-800 hover:border-[#522871]/50 hover:text-[#522871] transition"
              >
                Explore NEET Results
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SUCCESS_STORIES.map((story) => (
                <Link
                  key={story.slug}
                  href={story.path}
                  className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-[#522871]/40 transition flex flex-col sm:flex-row gap-5 items-start"
                >
                  <div className="relative w-24 h-28 rounded-xl overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200">
                    <Image
                      src={story.image}
                      alt={`${story.studentName} — ${story.collegeAlternateName}`}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#522871] bg-purple-50 px-2.5 py-1 rounded-md border border-purple-100">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {story.badgeLabel}
                    </span>
                    <h2 className="text-xl font-bold text-[#1E1B4B] mt-2.5 group-hover:text-[#522871] transition-colors">
                      {story.studentName}’s {story.exam} Success Story
                    </h2>
                    <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                      {story.cardSummary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ExploreLinks />
      </main>

      <Footer />
    </>
  );
}

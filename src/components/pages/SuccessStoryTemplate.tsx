import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection, { type FaqItem } from "@/components/FAQSection";
import ExploreLinks from "@/components/ExploreLinks";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { SITE_URL, buildPageGraph } from "@/lib/seo";

export interface SuccessStoryConfig {
  path: string;
  studentName: string;
  studentIdFragment: string;
  exam: string;
  badgeLabel: string;
  collegeName?: string;
  collegeAlternateName: string;
  collegeUrl?: string;
  collegeId?: string;
  image: string;
  seoTitle?: string;
  headline: string;
  description: string;
  introText: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    link?: { label: string; href: string };
  }>;
  advice?: {
    heading: string;
    quote: string;
    attribution: string;
  };
  ctaHeading: string;
  ctaBody: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  breadcrumbParent?: { name: string; path: string };
  faqs: FaqItem[];
}

export default function SuccessStoryTemplate({
  story,
}: {
  story: SuccessStoryConfig;
}) {
  const pageUrl = `${SITE_URL}${story.path}`;
  const personId = `${pageUrl}#${story.studentIdFragment}`;
  const articleId = `${pageUrl}#article`;

  const articleNode: Record<string, unknown> = {
    "@type": "Article",
    "@id": articleId,
    url: pageUrl,
    headline: story.headline,
    description: story.description,
    inLanguage: "en-IN",
    image: `${SITE_URL}${story.image}`,
    articleSection: "Student Success Stories",
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": personId },
    ...(story.collegeId ? { mentions: { "@id": story.collegeId } } : {}),
  };

  const personNode: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: story.studentName,
  };

  const extraNodes: Array<Record<string, unknown>> = [articleNode, personNode];
  if (story.collegeName && story.collegeId) {
    extraNodes.push({
      "@type": "CollegeOrUniversity",
      "@id": story.collegeId,
      name: story.collegeName,
      alternateName: story.collegeAlternateName,
      ...(story.collegeUrl ? { url: story.collegeUrl } : {}),
    });
  }

  const nodes = buildPageGraph({
    path: story.path,
    title: story.headline,
    description: story.description,
    mainEntity: { "@id": articleId },
    breadcrumbs: [
      { name: "Home", path: "/" },
      story.breadcrumbParent || { name: "IIT-JEE Results", path: "/result/jee" },
      { name: story.studentName, path: story.path },
    ],
    extraNodes,
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <Navbar />

      <main id="main-content" className="min-h-screen bg-white">
        <article>
          {/* Hero */}
          <header className="pt-32 lg:pt-36 pb-14 px-6 bg-[#F8F8FA] border-b border-zinc-200">
            <div className="max-w-4xl mx-auto">
              <Link
                href="/success-stories"
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-[#522871] transition mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Success Stories
              </Link>

              <div className="flex flex-col sm:flex-row gap-6 sm:items-center">
                <div className="relative w-28 h-32 sm:w-32 sm:h-36 rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-sm shrink-0">
                  <Image
                    src={story.image}
                    alt={`${story.studentName} — ${story.collegeAlternateName}`}
                    fill
                    sizes="(max-width: 640px) 112px, 128px"
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-[#522871]">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {story.badgeLabel}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-bold text-[#1E1B4B] mt-3 tracking-tight">
                    {story.headline}
                  </h1>
                  <p className="text-zinc-600 text-base sm:text-lg mt-3 leading-relaxed">
                    {story.introText}
                    {story.collegeUrl && (
                      <>
                        {" "}
                        <a
                          href={story.collegeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#522871] font-semibold hover:underline"
                        >
                          {story.collegeAlternateName}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Story Body */}
          <section className="py-14 px-6 border-b border-zinc-200">
            <div className="max-w-3xl mx-auto space-y-10 text-zinc-700 text-base sm:text-lg leading-relaxed">
              {story.sections.map((section, idx) => (
                <div
                  key={section.heading}
                  className={
                    idx > 0 ? "space-y-4 pt-6 border-t border-zinc-200" : "space-y-4"
                  }
                >
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] tracking-tight">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {section.link && (
                    <p>
                      <Link
                        href={section.link.href}
                        className="inline-flex items-center gap-1.5 text-[#522871] font-semibold hover:underline"
                      >
                        {section.link.label}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </p>
                  )}
                </div>
              ))}

              {story.advice && (
                <div className="rounded-2xl bg-[#F8F8FA] border border-zinc-200 p-6 sm:p-8 space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B4B] tracking-tight">
                    {story.advice.heading}
                  </h2>
                  <blockquote className="text-zinc-800 italic leading-relaxed border-l-4 border-[#522871] pl-4">
                    {story.advice.quote}
                  </blockquote>
                  <p className="text-sm font-semibold text-[#522871] pt-1">
                    {story.advice.attribution}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* FAQ Section (emits FAQPage JSON-LD automatically) */}
          <FAQSection faqs={story.faqs} title="Frequently Asked Questions" />

          {/* CTA Section */}
          <section className="py-16 px-6 bg-[#F8F8FA] border-b border-zinc-200">
            <div className="max-w-3xl mx-auto rounded-2xl bg-[#522871] text-white p-8 sm:p-10 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {story.ctaHeading}
              </h2>
              <p className="text-purple-100 mt-3 text-base leading-relaxed">
                {story.ctaBody}
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <Link
                  href={story.ctaPrimary.href}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#522871] font-bold text-sm hover:bg-purple-50 transition"
                >
                  {story.ctaPrimary.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={story.ctaSecondary.href}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-purple-300/50 text-white font-bold text-sm hover:bg-white/10 transition"
                >
                  {story.ctaSecondary.label}
                </Link>
              </div>
            </div>
          </section>
        </article>

        <ExploreLinks />
      </main>

      <Footer />
    </>
  );
}

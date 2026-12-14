import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SuccessStoryTemplate from "@/components/pages/SuccessStoryTemplate";
import { buildPageMetadata } from "@/lib/seo";
import {
  SUCCESS_STORIES,
  getSuccessStoryBySlug,
} from "@/lib/successStoriesData";

export function generateStaticParams() {
  return SUCCESS_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getSuccessStoryBySlug(slug);
  if (!story) {
    return buildPageMetadata({
      title: "Success Story Not Found | Team Excellent",
      description: "The requested student success story could not be found.",
      path: `/success-stories/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: story.seoTitle || story.headline,
    description: story.description,
    path: story.path,
    ogImage: story.image,
  });
}

export default async function SuccessStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getSuccessStoryBySlug(slug);
  if (!story) {
    notFound();
  }

  return <SuccessStoryTemplate story={story} />;
}

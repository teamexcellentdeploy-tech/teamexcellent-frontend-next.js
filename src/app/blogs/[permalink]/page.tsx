import type { Metadata } from "next";
import BlogDetailView from "@/components/pages/BlogDetailView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { API_BASE_URL } from "@/lib/api";
import {
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const revalidate = 600;

async function getBlog(permalink: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/permalink/${permalink}`, {
      next: { revalidate: 600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.blog || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ permalink: string }>;
}): Promise<Metadata> {
  const { permalink } = await params;
  const blog = await getBlog(permalink);

  if (!blog) {
    return buildPageMetadata({
      title: "Blog Post Not Found | Team Excellent Career Institute",
      description: "The requested blog article could not be found.",
      path: `/blogs/${permalink}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: blog.seoTitle || `${blog.title} | Team Excellent`,
    description:
      blog.seoDescription ||
      blog.excerpt ||
      "Read expert JEE and NEET preparation articles from Team Excellent Career Institute.",
    keywords: blog.seoKeywords || undefined,
    ogTitle: blog.ogTitle || blog.seoTitle || blog.title,
    ogDescription: blog.ogDescription || blog.seoDescription || blog.excerpt,
    ogImage: blog.featuredImage || "/logo192.png",
    path: `/blogs/${permalink}`,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ permalink: string }>;
}) {
  const { permalink } = await params;
  const blog = await getBlog(permalink);

  const normalizedImage = blog?.featuredImage
    ? blog.featuredImage.startsWith("http")
      ? blog.featuredImage
      : `${SITE_URL}${blog.featuredImage.startsWith("/") ? "" : "/"}${blog.featuredImage}`
    : `${SITE_URL}/logo192.png`;

  const pageUrl = `${SITE_URL}/blogs/${permalink}`;
  const isAlbertNewwel =
    !blog?.authorName ||
    blog.authorName.trim().toLowerCase() === "albert newwel";

  const articleSchema: Record<string, unknown> | null = blog
    ? {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        url: pageUrl,
        headline: blog.title,
        description: blog.seoDescription || blog.excerpt || blog.title,
        inLanguage: "en-IN",
        datePublished: blog.datePosted,
        dateModified: blog.updatedAt || blog.datePosted,
        image: normalizedImage,
        author: isAlbertNewwel
          ? { "@id": `${SITE_URL}/#albert-newwel` }
          : { "@type": "Person", name: blog.authorName },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        isPartOf: {
          "@id": `${SITE_URL}/blogs#blog`,
        },
        mainEntityOfPage: {
          "@id": `${pageUrl}#webpage`,
        },
      }
    : null;

  const extraNodes: Array<Record<string, unknown>> = [];
  if (articleSchema) {
    extraNodes.push(articleSchema);
    if (isAlbertNewwel) {
      extraNodes.push({
        "@type": "Person",
        "@id": `${SITE_URL}/#albert-newwel`,
        name: "Albert Newwel",
      });
    }
  }

  const nodes = buildPageGraph({
    path: `/blogs/${permalink}`,
    title: blog?.title || "Article",
    description:
      blog?.seoDescription ||
      blog?.excerpt ||
      "Read expert JEE and NEET preparation articles from Team Excellent Career Institute.",
    ...(articleSchema ? { mainEntity: { "@id": `${pageUrl}#article` } } : {}),
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Insights & Study Guides", path: "/blogs" },
      { name: blog?.title || "Article", path: `/blogs/${permalink}` },
    ],
    extraNodes,
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <BlogDetailView initialBlog={blog} />
    </>
  );
}

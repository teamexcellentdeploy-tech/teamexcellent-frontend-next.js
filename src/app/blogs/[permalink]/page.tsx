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

  const articleSchema: Record<string, unknown> | null = blog
    ? {
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/blogs/${permalink}#article`,
        headline: blog.title,
        description: blog.seoDescription || blog.excerpt || blog.title,
        image: normalizedImage,
        datePublished: blog.datePosted,
        dateModified: blog.updatedAt || blog.datePosted,
        author: blog.authorName
          ? {
              "@type": "Person",
              name: blog.authorName,
            }
          : {
              "@id": `${SITE_URL}/#organization`,
            },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        mainEntityOfPage: {
          "@id": `${SITE_URL}/blogs/${permalink}#webpage`,
        },
      }
    : null;

  const nodes = buildPageGraph({
    path: `/blogs/${permalink}`,
    title: blog?.seoTitle || `${blog?.title || "Article"} | Team Excellent`,
    description:
      blog?.seoDescription ||
      blog?.excerpt ||
      "Read expert JEE and NEET preparation articles from Team Excellent Career Institute.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blogs", path: "/blogs" },
      { name: blog?.title || "Article", path: `/blogs/${permalink}` },
    ],
    extraNodes: articleSchema ? [articleSchema] : [],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <BlogDetailView initialBlog={blog} />
    </>
  );
}

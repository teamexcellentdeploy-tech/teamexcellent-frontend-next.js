import type { Metadata } from "next";
import BlogsView from "@/components/pages/BlogsView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { SITE_URL, buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export const metadata: Metadata = buildPageMetadata({
  title:
    "Blogs & Exam Guides | Team Excellent Career Institute Patna",
  description:
    "Read expert JEE Main, JEE Advanced, NEET UG, and Class 6-10 preparation tips, study strategies, and exam updates from Team Excellent Career Institute, Patna.",
  keywords:
    "JEE preparation blog, NEET study tips, Team Excellent blogs, Patna coaching articles",
  path: "/blogs",
});

export default function BlogsPage() {
  const title = "Insights & Study Guides";
  const description =
    "Read expert JEE Main, JEE Advanced, NEET UG, and Class 6-10 preparation tips, study strategies, and exam updates from Team Excellent Career Institute, Patna.";

  const blogNode = {
    "@type": "Blog",
    "@id": `${SITE_URL}/blogs#blog`,
    name: title,
    url: `${SITE_URL}/blogs`,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const nodes = buildPageGraph({
    path: "/blogs",
    title,
    description,
    webPageType: "CollectionPage",
    mainEntity: { "@id": `${SITE_URL}/blogs#blog` },
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: title, path: "/blogs" },
    ],
    extraNodes: [blogNode],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <BlogsView />
    </>
  );
}

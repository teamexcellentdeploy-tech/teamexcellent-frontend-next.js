import type { Metadata } from "next";
import BlogsView from "@/components/pages/BlogsView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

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
  const nodes = buildPageGraph({
    path: "/blogs",
    title: "Blogs & Exam Guides | Team Excellent Career Institute Patna",
    description:
      "Read expert JEE Main, JEE Advanced, NEET UG, and Class 6-10 preparation tips, study strategies, and exam updates from Team Excellent Career Institute, Patna.",
    webPageType: "CollectionPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blogs", path: "/blogs" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <BlogsView />
    </>
  );
}

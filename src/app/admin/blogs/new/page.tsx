import type { Metadata } from "next";
import BlogEditor from "@/components/BlogEditor";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "New Blog | Admin | Team Excellent",
  description: "Create a new blog post.",
  path: "/admin/blogs/new",
  noIndex: true,
});

export default function AdminNewBlogPage() {
  return <BlogEditor />;
}

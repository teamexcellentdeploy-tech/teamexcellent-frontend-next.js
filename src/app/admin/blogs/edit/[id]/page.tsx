import type { Metadata } from "next";
import BlogEditor from "@/components/BlogEditor";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Edit Blog | Admin | Team Excellent",
  description: "Edit blog post.",
  path: "/admin/blogs/edit",
  noIndex: true,
});

export default function AdminEditBlogPage() {
  return <BlogEditor />;
}

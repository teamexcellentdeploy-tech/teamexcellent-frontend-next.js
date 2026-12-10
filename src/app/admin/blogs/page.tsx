import type { Metadata } from "next";
import AdminBlogsView from "@/components/pages/AdminBlogsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Blogs | Team Excellent",
  description: "Manage blogs at Team Excellent Career Institute.",
  path: "/admin/blogs",
  noIndex: true,
});

export default function AdminBlogsPage() {
  return <AdminBlogsView />;
}

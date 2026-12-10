import type { Metadata } from "next";
import AdminReviewsView from "@/components/pages/AdminReviewsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Reviews | Team Excellent",
  description: "Manage reviews at Team Excellent Career Institute.",
  path: "/admin/reviews",
  noIndex: true,
});

export default function AdminReviewsPage() {
  return <AdminReviewsView />;
}

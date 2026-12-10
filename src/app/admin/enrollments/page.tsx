import type { Metadata } from "next";
import AdminEnrollmentsView from "@/components/pages/AdminEnrollmentsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Enrollments | Team Excellent",
  description: "Manage enrollments at Team Excellent Career Institute.",
  path: "/admin/enrollments",
  noIndex: true,
});

export default function AdminEnrollmentsPage() {
  return <AdminEnrollmentsView />;
}

import type { Metadata } from "next";
import AdminCareersView from "@/components/pages/AdminCareersView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Careers | Team Excellent",
  description: "Manage career openings at Team Excellent Career Institute.",
  path: "/admin/careers",
  noIndex: true,
});

export default function AdminCareersPage() {
  return <AdminCareersView />;
}

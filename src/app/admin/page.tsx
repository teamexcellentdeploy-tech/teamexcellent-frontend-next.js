import type { Metadata } from "next";
import AdminDashboardView from "@/components/pages/AdminDashboardView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Dashboard | Team Excellent",
  description: "Admin dashboard for Team Excellent Career Institute.",
  path: "/admin",
  noIndex: true,
});

export default function AdminDashboardPage() {
  return <AdminDashboardView />;
}

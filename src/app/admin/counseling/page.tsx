import type { Metadata } from "next";
import AdminCounselingView from "@/components/pages/AdminCounselingView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Counseling | Team Excellent",
  description: "Manage counseling requests at Team Excellent Career Institute.",
  path: "/admin/counseling",
  noIndex: true,
});

export default function AdminCounselingPage() {
  return <AdminCounselingView />;
}

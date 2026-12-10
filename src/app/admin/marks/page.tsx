import type { Metadata } from "next";
import AdminLoginView from "@/components/pages/AdminLoginView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Marks | Team Excellent",
  description: "Manage student marks at Team Excellent Career Institute.",
  path: "/admin/marks",
  noIndex: true,
});

export default function AdminMarksPage() {
  return <AdminLoginView />;
}

import type { Metadata } from "next";
import AdminLoginView from "@/components/pages/AdminLoginView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Login | Team Excellent",
  description: "Admin login portal for Team Excellent Career Institute.",
  path: "/admin-login",
  noIndex: true,
});

export default function AdminLoginPage() {
  return <AdminLoginView />;
}

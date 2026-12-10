import type { Metadata } from "next";
import CareersView from "@/components/pages/CareersView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { buildPageGraph, buildPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export const metadata: Metadata = buildPageMetadata({
  title: "Careers & Faculty Openings | Team Excellent Career Institute Patna",
  description:
    "Join Team Excellent Career Institute in Patna. Explore open positions for IIT-JEE & NEET faculty, academic mentors, and staff.",
  keywords:
    "Team Excellent careers, JEE faculty jobs Patna, NEET teacher jobs Bihar, coaching institute jobs",
  path: "/careers",
});

export default function CareersPage() {
  const nodes = buildPageGraph({
    path: "/careers",
    title: "Careers & Faculty Openings | Team Excellent Career Institute Patna",
    description:
      "Join Team Excellent Career Institute in Patna. Explore open positions for IIT-JEE & NEET faculty, academic mentors, and staff.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Careers", path: "/careers" },
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <CareersView />
    </>
  );
}

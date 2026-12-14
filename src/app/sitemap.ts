import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";
import { SUCCESS_STORIES } from "@/lib/successStoriesData";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://teamexcellentcareerinstitute.in";
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://team-excellent-website-backend.vercel.app/api";

const FALLBACK_LAST_MOD = new Date("2026-12-10T00:00:00Z");

const REDIRECTED_BLOG_PERMALINKS = new Set([
  "role-of-time-management-in-jee-and-neet-preparation",
]);

function getRouteLastModified(routePath: string): Date {
  try {
    const segments =
      routePath === "/"
        ? ["page.tsx"]
        : [...routePath.slice(1).split("/"), "page.tsx"];
    const filePath = path.join(/*turbopackIgnore: true*/ process.cwd(), "src", "app", ...segments);
    return fs.statSync(filePath).mtime;
  } catch {
    return FALLBACK_LAST_MOD;
  }
}

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/admission", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/best-jee-coaching-in-patna", changeFrequency: "weekly", priority: 1.0 },
    { path: "/compare-jee-neet-coaching-patna", changeFrequency: "monthly", priority: 0.8 },
    { path: "/iit-jee-coaching-in-patna", changeFrequency: "weekly", priority: 1.0 },
    { path: "/jee-coaching-in-patna", changeFrequency: "weekly", priority: 0.9 },
    { path: "/jee-main-coaching-in-patna", changeFrequency: "weekly", priority: 0.9 },
    { path: "/jee-advanced-coaching-in-patna", changeFrequency: "weekly", priority: 0.9 },
    { path: "/jee-dropper-coaching-in-patna", changeFrequency: "weekly", priority: 0.9 },
    { path: "/best-neet-coaching-in-patna", changeFrequency: "weekly", priority: 1.0 },
    { path: "/medical-coaching-in-patna", changeFrequency: "weekly", priority: 0.9 },
    { path: "/neet-coaching-in-patna", changeFrequency: "weekly", priority: 0.9 },
    { path: "/neet-class-12-in-patna", changeFrequency: "weekly", priority: 0.8 },
    { path: "/neet-dropper-coaching-in-patna", changeFrequency: "weekly", priority: 0.9 },
    { path: "/class-6-to-10", changeFrequency: "weekly", priority: 0.8 },
    { path: "/class-6-in-patna", changeFrequency: "monthly", priority: 0.7 },
    { path: "/class-7-in-patna", changeFrequency: "monthly", priority: 0.7 },
    { path: "/class-8-in-patna", changeFrequency: "monthly", priority: 0.7 },
    { path: "/class-9-in-patna", changeFrequency: "monthly", priority: 0.7 },
    { path: "/class-10-in-patna", changeFrequency: "monthly", priority: 0.7 },
    { path: "/study-material", changeFrequency: "monthly", priority: 0.7 },
    { path: "/test-series", changeFrequency: "monthly", priority: 0.7 },
    { path: "/scholarship", changeFrequency: "weekly", priority: 0.8 },
    { path: "/rank-predictor", changeFrequency: "monthly", priority: 0.7 },
    { path: "/college-predictor", changeFrequency: "monthly", priority: 0.7 },
    { path: "/result", changeFrequency: "weekly", priority: 0.8 },
    { path: "/result/jee", changeFrequency: "weekly", priority: 0.8 },
    { path: "/result/neet", changeFrequency: "weekly", priority: 0.8 },
    { path: "/success-stories", changeFrequency: "weekly", priority: 0.8 },
    ...SUCCESS_STORIES.map((s) => ({
      path: s.path,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { path: "/student-portal", changeFrequency: "monthly", priority: 0.6 },
    { path: "/careers", changeFrequency: "weekly", priority: 0.6 },
    { path: "/blogs", changeFrequency: "daily", priority: 0.8 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.4 },
  ];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: route.path === "/" ? `${BASE_URL}/` : `${BASE_URL}${route.path}`,
    lastModified: getRouteLastModified(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  let blogEntries: MetadataRoute.Sitemap = [];
  let careerEntries: MetadataRoute.Sitemap = [];

  try {
    const blogRes = await fetch(`${API_BASE_URL}/blogs/published?page=1&limit=200`, {
      next: { revalidate: 1800 },
    });
    if (blogRes.ok) {
      const blogData = await blogRes.json();
      const blogs = blogData?.blogs || [];
      blogEntries = blogs
        .filter((b: { permalink?: string }) => {
          const slug = b.permalink?.trim().replace(/^\/+/, "");
          return Boolean(slug) && !REDIRECTED_BLOG_PERMALINKS.has(slug as string);
        })
        .map((b: { permalink: string; updatedAt?: string; datePosted?: string }) => ({
          url: `${BASE_URL}/blogs/${b.permalink.trim().replace(/^\/+/, "")}`,
          lastModified: new Date(b.updatedAt || b.datePosted || Date.now()),
          changeFrequency: "weekly",
          priority: 0.8,
        }));
    }
  } catch {
    // Fallback gracefully if backend is unreachable during build
  }

  try {
    const careerRes = await fetch(`${API_BASE_URL}/careers`, {
      next: { revalidate: 1800 },
    });
    if (careerRes.ok) {
      const careerData = await careerRes.json();
      const careers = careerData?.careers || careerData || [];
      if (Array.isArray(careers)) {
        careerEntries = careers
          .filter((c: { _id?: string }) => Boolean(c._id))
          .map((c: { _id: string; updatedAt?: string; datePosted?: string }) => ({
            url: `${BASE_URL}/careers/${c._id}`,
            lastModified: new Date(c.updatedAt || c.datePosted || Date.now()),
            changeFrequency: "weekly",
            priority: 0.6,
          }));
      }
    }
  } catch {
    // Fallback gracefully if backend is unreachable during build
  }

  return [...staticEntries, ...blogEntries, ...careerEntries];
}

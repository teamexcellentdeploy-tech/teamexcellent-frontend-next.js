import type { Metadata } from "next";
import CareerDetailView from "@/components/pages/CareerDetailView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { API_BASE_URL } from "@/lib/api";
import {
  SITE_URL,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const revalidate = 600;

async function getCareer(id: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/careers/${id}`, {
      next: { revalidate: 600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.career || data || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const career = await getCareer(id);

  if (!career || !career.title) {
    return buildPageMetadata({
      title: "Job Opening | Team Excellent Career Institute",
      description:
        "Explore faculty and staff career opportunities at Team Excellent Career Institute, Patna.",
      path: `/careers/${id}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${career.title} - Careers | Team Excellent`,
    description:
      career.description?.replace(/<[^>]*>/g, "").slice(0, 155) ||
      `Apply for ${career.title} at Team Excellent Career Institute, Patna.`,
    path: `/careers/${id}`,
  });
}

function mapEmploymentType(jobType?: string): string {
  const normalized = (jobType || "").toLowerCase();
  if (normalized.includes("part")) return "PART_TIME";
  if (normalized.includes("contract")) return "CONTRACTOR";
  if (normalized.includes("intern")) return "INTERN";
  if (normalized.includes("temp")) return "TEMPORARY";
  if (normalized.includes("full")) return "FULL_TIME";
  return "OTHER";
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const career = await getCareer(id);
  const postedDate = career?.datePosted || career?.createdAt;

  const jobSchema: Record<string, unknown> | null =
    career && career.title
      ? {
          "@type": "JobPosting",
          "@id": `${SITE_URL}/careers/${id}#job`,
          title: career.title,
          description: career.description || career.title,
          ...(postedDate ? { datePosted: postedDate } : {}),
          employmentType: mapEmploymentType(career.jobType || career.type),
          hiringOrganization: {
            "@id": `${SITE_URL}/#organization`,
          },
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri",
              addressLocality: "Patna",
              addressRegion: "Bihar",
              postalCode: "800016",
              addressCountry: "IN",
            },
          },
        }
      : null;

  const nodes = buildPageGraph({
    path: `/careers/${id}`,
    title: `${career?.title || "Position"} - Careers | Team Excellent`,
    description:
      career?.description?.replace(/<[^>]*>/g, "").slice(0, 155) ||
      "Apply for academic and staff positions at Team Excellent Career Institute, Patna.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Careers", path: "/careers" },
      { name: career?.title || "Position", path: `/careers/${id}` },
    ],
    extraNodes: jobSchema ? [jobSchema] : [],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <CareerDetailView initialCareer={career} />
    </>
  );
}

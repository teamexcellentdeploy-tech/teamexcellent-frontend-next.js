import type { Metadata } from "next";

export const SITE_URL = "https://teamexcellentcareerinstitute.in";

export const ORGANIZATION_NODE: Record<string, unknown> = {
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#organization`,
  name: "Team Excellent Career Institute",
  alternateName: "Team Excellent Coaching Institute Patna",
  foundingDate: "2014",
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#albert-newwel`,
    name: "Albert Newwel",
    jobTitle: "Founder & Director",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Technology (BHU) Varanasi",
    },
  },
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo192.png`,
  },
  image: `${SITE_URL}/logo192.png`,
  description:
    "Team Excellent Career Institute is a coaching institute in Patna, Bihar, offering IIT-JEE Main & Advanced, NEET UG, Class 6-10 Foundation, and JEE/NEET Dropper batches.",
  telephone: "+91-9942000371",
  email: "teamexcellentpatna@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "800016",
    addressCountry: "IN",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Patna",
      sameAs: "https://en.wikipedia.org/wiki/Patna",
    },
    {
      "@type": "State",
      name: "Bihar",
      sameAs: "https://en.wikipedia.org/wiki/Bihar",
    },
  ],
  sameAs: [
    "https://www.google.com/maps?cid=16308605353139354202",
    "https://www.facebook.com/share/1JTxznYnFg/",
    "https://www.instagram.com/team.excellent.patna",
    "https://www.linkedin.com/company/teamexcellentpatna",
    "https://www.youtube.com/@teamexcellentpatna",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9942000371",
      contactType: "admissions desk",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-9942000372",
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
};

export const LOCAL_BUSINESS_NODE: Record<string, unknown> = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "Team Excellent Career Institute",
  url: SITE_URL,
  image: `${SITE_URL}/logo192.png`,
  telephone: "+91-9942000371",
  email: "teamexcellentpatna@gmail.com",
  priceRange: "₹₹",
  hasMap: "https://www.google.com/maps?cid=16308605353139354202",
  parentOrganization: {
    "@id": `${SITE_URL}/#organization`,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "800016",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.603192,
    longitude: 85.174559,
  },
  areaServed: [
    { "@type": "City", name: "Patna" },
    { "@type": "Place", name: "Saketpuri, Patna" },
    { "@type": "Place", name: "Bajar Samiti, Patna" },
    { "@type": "Place", name: "Kankarbagh, Patna" },
    { "@type": "Place", name: "Rajendra Nagar, Patna" },
    { "@type": "Place", name: "Boring Road, Patna" },
    { "@type": "State", name: "Bihar" },
  ],
  openingHours: "Mo-Sa 08:00-20:00",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
};

export const WEBSITE_NODE: Record<string, unknown> = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Team Excellent Career Institute",
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/blogs?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export const ORGANIZATION_DATA = {
  "@context": "https://schema.org",
  ...ORGANIZATION_NODE,
  "@type": ["EducationalOrganization", "LocalBusiness"],
  geo: LOCAL_BUSINESS_NODE.geo,
  hasMap: LOCAL_BUSINESS_NODE.hasMap,
  priceRange: LOCAL_BUSINESS_NODE.priceRange,
  openingHoursSpecification: LOCAL_BUSINESS_NODE.openingHoursSpecification,
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogTitle,
  ogDescription,
  ogImage = "/logo192.png",
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url,
      type: "website",
      locale: "en_IN",
      siteName: "Team Excellent Career Institute",
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || title,
      description: ogDescription || description,
      images: [ogImage],
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildCourseSchema({
  name,
  description,
  path,
  educationalLevel,
  schedule,
  aggregateRating,
}: {
  name: string;
  description: string;
  path: string;
  educationalLevel?: string;
  schedule?: string;
  aggregateRating?: { ratingValue: number; reviewCount: number };
}) {
  const pageUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${pageUrl}#course`,
    name,
    description,
    url: pageUrl,
    courseMode: "onsite",
    inLanguage: ["en", "hi"],
    ...(educationalLevel ? { educationalLevel } : {}),
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: {
        "@id": `${SITE_URL}/#localbusiness`,
      },
      ...(schedule
        ? {
            courseSchedule: {
              "@type": "Schedule",
              repeatFrequency: schedule,
            },
          }
        : {}),
    },
    ...(aggregateRating && aggregateRating.reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: aggregateRating.ratingValue,
            reviewCount: aggregateRating.reviewCount,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}

export function stripContext(
  node: Record<string, unknown>
): Record<string, unknown> {
  const { "@context": _ctx, ...rest } = node;
  return rest;
}

export function buildPageGraph({
  path,
  title,
  description,
  webPageType = "WebPage",
  breadcrumbs,
  extraNodes = [],
}: {
  path: string;
  title: string;
  description: string;
  webPageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  breadcrumbs: Array<{ name: string; path: string }>;
  extraNodes?: Array<Record<string, unknown>>;
}): Array<Record<string, unknown>> {
  const pageUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const webPageNode: Record<string, unknown> = {
    "@type": webPageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    breadcrumb: { "@id": breadcrumbId },
  };
  const breadcrumbNode: Record<string, unknown> = {
    ...stripContext(buildBreadcrumbSchema(breadcrumbs)),
    "@id": breadcrumbId,
  };

  return [
    ORGANIZATION_NODE,
    LOCAL_BUSINESS_NODE,
    WEBSITE_NODE,
    webPageNode,
    breadcrumbNode,
    ...extraNodes.map(stripContext),
  ];
}

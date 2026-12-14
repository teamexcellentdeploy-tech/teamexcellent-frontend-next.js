import type { Metadata } from "next";

export const SITE_URL = "https://teamexcellentcareerinstitute.in";

export const ORGANIZATION_NODE: Record<string, unknown> = {
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#organization`,
  name: "Team Excellent Career Institute",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo192.png`,
  },
  description:
    "Classroom coaching in Patna for IIT-JEE Main and Advanced, NEET UG, and Classes 6–10 Foundation.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "800016",
    addressCountry: "IN",
  },
  telephone: ["+919942000371", "+919942000372"],
  email: "teamexcellentpatna@gmail.com",
  location: {
    "@id": `${SITE_URL}/#localbusiness`,
  },
  sameAs: [
    "https://www.facebook.com/share/1JTxznYnFg/",
    "https://www.instagram.com/team.excellent.patna",
    "https://www.linkedin.com/company/teamexcellentpatna",
    "https://www.youtube.com/@teamexcellentpatna",
  ],
};

export const LOCAL_BUSINESS_NODE: Record<string, unknown> = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "Team Excellent Career Institute",
  url: `${SITE_URL}/contact`,
  image: `${SITE_URL}/logo192.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Near NMCH College, Bajar Samiti, New Kunj Colony, Saketpuri",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "800016",
    addressCountry: "IN",
  },
  telephone: ["+919942000371", "+919942000372"],
  email: "teamexcellentpatna@gmail.com",
  parentOrganization: {
    "@id": `${SITE_URL}/#organization`,
  },
  hasMap: "https://www.google.com/maps?cid=16308605353139354202",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.603192,
    longitude: 85.174559,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "https://schema.org/Monday",
      "https://schema.org/Tuesday",
      "https://schema.org/Wednesday",
      "https://schema.org/Thursday",
      "https://schema.org/Friday",
      "https://schema.org/Saturday",
    ],
    opens: "08:00",
    closes: "20:00",
  },
};

export const WEBSITE_NODE: Record<string, unknown> = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Team Excellent Career Institute",
  url: `${SITE_URL}/`,
  inLanguage: "en-IN",
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
};

export const ACADEMIC_COUNSELLING_SERVICE_NODE: Record<string, unknown> = {
  "@type": "Service",
  "@id": `${SITE_URL}/contact#academic-counselling`,
  name: "Academic Counselling",
  serviceType: "Coaching admissions counselling",
  description:
    "Talk with the Patna academic counsellors about coaching batches, admissions, and campus visits.",
  url: `${SITE_URL}/contact`,
  provider: {
    "@id": `${SITE_URL}/#organization`,
  },
  areaServed: {
    "@type": "City",
    name: "Patna",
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

export interface CourseInput {
  id?: string;
  name: string;
  description: string;
  path: string;
  educationalLevel?: string;
  teaches?: string[];
  schedule?: string;
  aggregateRating?: { ratingValue: number; reviewCount: number };
}

export function buildCourseSchema({
  id,
  name,
  description,
  path,
  educationalLevel,
  teaches,
}: CourseInput) {
  const pageUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    "@type": "Course",
    "@id": id || `${pageUrl}#course`,
    url: pageUrl,
    name,
    description,
    ...(educationalLevel ? { educationalLevel } : {}),
    ...(teaches && teaches.length > 0 ? { teaches } : {}),
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildCourseListNode({
  path,
  name,
  courses,
}: {
  path: string;
  name: string;
  courses: CourseInput[];
}): Record<string, unknown> {
  const pageUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    "@type": "ItemList",
    "@id": `${pageUrl}#list`,
    name,
    numberOfItems: courses.length,
    itemListElement: courses.map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: buildCourseSchema(course),
    })),
  };
}

export function buildWebAppNode({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}): Record<string, unknown> {
  const pageUrl = `${SITE_URL}${path}`;
  return {
    "@type": "WebApplication",
    "@id": `${pageUrl}#application`,
    name,
    url: pageUrl,
    description,
    applicationCategory: "EducationalApplication",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export const JEE_COURSES: CourseInput[] = [
  {
    id: `${SITE_URL}/iit-jee-coaching-in-patna#course`,
    path: "/iit-jee-coaching-in-patna",
    name: "IIT-JEE Complete Program",
    description:
      "Two-year classroom program starting in Class 11 that covers JEE Main and Advanced.",
    educationalLevel: "Class 11 entry",
    teaches: ["JEE Main", "JEE Advanced"],
  },
  {
    id: `${SITE_URL}/jee-coaching-in-patna#class-12-course`,
    path: "/jee-coaching-in-patna",
    name: "JEE Class 12 Program",
    description:
      "One-year preparation for Class 12 board exams, JEE Main and JEE Advanced.",
    educationalLevel: "Class 12",
    teaches: ["Class 12 board preparation", "JEE Main", "JEE Advanced"],
  },
  {
    id: `${SITE_URL}/jee-dropper-coaching-in-patna#course`,
    path: "/jee-dropper-coaching-in-patna",
    name: "JEE Dropper Coaching",
    description:
      "One-year JEE Main and Advanced preparation for Class 12 graduates, with CBT mocks and daily doubt support.",
    educationalLevel: "Class 12 graduates",
    teaches: ["JEE Main", "JEE Advanced"],
  },
];

export const NEET_COURSES: CourseInput[] = [
  {
    id: `${SITE_URL}/neet-coaching-in-patna#course`,
    path: "/neet-coaching-in-patna",
    name: "NEET Coaching in Patna (Class 11)",
    description:
      "Two-year NEET UG classroom program starting in Class 11, with NCERT-based teaching and OMR mock tests.",
    educationalLevel: "Class 11 entry",
    teaches: ["NEET UG", "Biology", "Physics", "Chemistry"],
  },
  {
    id: `${SITE_URL}/neet-class-12-in-patna#course`,
    path: "/neet-class-12-in-patna",
    name: "NEET Class 12 Target Batch",
    description:
      "One-year classroom program covering Class 12 board preparation and the NEET UG syllabus.",
    educationalLevel: "Class 12",
    teaches: ["NEET UG", "Class 12 board preparation"],
  },
  {
    id: `${SITE_URL}/neet-dropper-coaching-in-patna#course`,
    path: "/neet-dropper-coaching-in-patna",
    name: "NEET Dropper Coaching",
    description:
      "NEET UG repeater batch for Class 12 graduates, with classroom instruction, OMR mocks, and a daily doubt desk.",
    educationalLevel: "Class 12 graduates",
    teaches: ["NEET UG", "Biology", "Physics", "Chemistry"],
  },
];

export const FOUNDATION_COURSES: CourseInput[] = [
  {
    id: `${SITE_URL}/class-6-in-patna#course`,
    path: "/class-6-in-patna",
    name: "Class 6 Foundation Course",
    description:
      "Class 6 classroom foundation program in Patna covering Mathematics, Science, English, Mental Ability.",
    educationalLevel: "Class 6",
    teaches: ["Mathematics", "Science", "English", "Mental Ability"],
  },
  {
    id: `${SITE_URL}/class-7-in-patna#course`,
    path: "/class-7-in-patna",
    name: "Class 7 Foundation Course",
    description:
      "Class 7 classroom foundation program in Patna covering Mathematics, Science, English, Mental Ability.",
    educationalLevel: "Class 7",
    teaches: ["Mathematics", "Science", "English", "Mental Ability"],
  },
  {
    id: `${SITE_URL}/class-8-in-patna#course`,
    path: "/class-8-in-patna",
    name: "Class 8 Foundation Course",
    description:
      "Class 8 classroom foundation program in Patna covering Mathematics, Science, English, Mental Ability.",
    educationalLevel: "Class 8",
    teaches: ["Mathematics", "Science", "English", "Mental Ability"],
  },
  {
    id: `${SITE_URL}/class-9-in-patna#course`,
    path: "/class-9-in-patna",
    name: "Class 9 Foundation Course",
    description:
      "Class 9 classroom foundation program in Patna covering Mathematics, Physics, Chemistry, Biology, Mental Ability.",
    educationalLevel: "Class 9",
    teaches: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Mental Ability",
    ],
  },
  {
    id: `${SITE_URL}/class-10-in-patna#course`,
    path: "/class-10-in-patna",
    name: "Class 10 Foundation Course",
    description:
      "Class 10 classroom foundation program in Patna covering Mathematics, Physics, Chemistry, Biology, Social Science, Mental Ability.",
    educationalLevel: "Class 10",
    teaches: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Social Science",
      "Mental Ability",
    ],
  },
];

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
  mainEntity,
  about,
  mentions,
  faqs,
  extraNodes = [],
}: {
  path: string;
  title: string;
  description: string;
  webPageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  breadcrumbs?: Array<{ name: string; path: string }>;
  mainEntity?: Record<string, unknown>;
  about?: Record<string, unknown>;
  mentions?: Record<string, unknown>;
  faqs?: Array<{ question: string; answer: string }>;
  extraNodes?: Array<Record<string, unknown>>;
}): Array<Record<string, unknown>> {
  const pageUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const hasBreadcrumbs = Boolean(breadcrumbs && breadcrumbs.length > 0);
  const hasFaqs = Boolean(faqs && faqs.length > 0);
  const breadcrumbId = `${pageUrl}#breadcrumbs`;
  const faqId = `${pageUrl}#faq`;

  const webPageNode: Record<string, unknown> = {
    "@type": webPageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(mainEntity ? { mainEntity } : {}),
    ...(about ? { about } : {}),
    ...(mentions ? { mentions } : {}),
    ...(hasFaqs ? { hasPart: { "@id": faqId } } : {}),
    ...(hasBreadcrumbs ? { breadcrumb: { "@id": breadcrumbId } } : {}),
  };

  const nodes: Array<Record<string, unknown>> = [
    ORGANIZATION_NODE,
    LOCAL_BUSINESS_NODE,
    WEBSITE_NODE,
    webPageNode,
  ];

  if (hasFaqs && faqs) {
    nodes.push({
      ...stripContext(buildFaqSchema(faqs)),
      "@id": faqId,
      name: `Frequently asked questions about ${title}`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      inLanguage: "en-IN",
    });
  }

  if (hasBreadcrumbs && breadcrumbs) {
    nodes.push({
      ...stripContext(buildBreadcrumbSchema(breadcrumbs)),
      "@id": breadcrumbId,
    });
  }

  for (const node of extraNodes) {
    nodes.push(stripContext(node));
  }

  return nodes;
}

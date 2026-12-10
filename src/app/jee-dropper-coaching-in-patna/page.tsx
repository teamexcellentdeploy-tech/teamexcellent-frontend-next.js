import type { Metadata } from "next";
import JeeDroppersView from "@/components/pages/JeeDroppersView";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { JEE_DROPPER_FAQS } from "@/lib/jeeDropperFaqs";
import {
  buildCourseSchema,
  buildFaqSchema,
  buildPageGraph,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "JEE Dropper Coaching in Patna | JEE Main & Advanced | Team Excellent",
  description: "1-Year JEE Dropper batch in Patna with diagnostic topic repair, daily practice sheets, 1-on-1 doubt desks, and weekly CBT mock tests. Book a free demo.",
  
  path: "/jee-dropper-coaching-in-patna",
});

export default function Page() {
  const nodes = buildPageGraph({
    path: "/jee-dropper-coaching-in-patna",
    title: "JEE Dropper Coaching in Patna | JEE Main & Advanced | Team Excellent",
    description:
      "1-Year JEE Dropper batch in Patna with diagnostic topic repair, daily practice sheets, 1-on-1 doubt desks, and weekly CBT mock tests. Book a free demo.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Best JEE Coaching in Patna", path: "/best-jee-coaching-in-patna" },
      {
        name: "JEE Dropper Coaching in Patna",
        path: "/jee-dropper-coaching-in-patna",
      },
    ],
    extraNodes: [
      buildCourseSchema({
        name: "1-Year JEE Dropper Batch",
        description:
          "1-Year JEE Dropper batch in Patna with diagnostic topic repair, daily practice sheets, 1-on-1 doubt desks, and weekly CBT mock tests. Book a free demo.",
        path: "/jee-dropper-coaching-in-patna",
        educationalLevel: "Class 12 Passout / JEE Dropper",
      }),
      buildFaqSchema(JEE_DROPPER_FAQS),
    ],
  });

  return (
    <>
      <SchemaMarkup nodes={nodes} />
      <JeeDroppersView />
    </>
  );
}

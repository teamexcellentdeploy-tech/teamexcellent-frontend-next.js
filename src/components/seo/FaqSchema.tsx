import { buildFaqSchema } from "@/lib/seo";

export interface FaqSchemaInput {
  question?: string;
  answer?: string;
  q?: string;
  a?: string;
}

export default function FaqSchema({
  faqs,
}: {
  faqs: FaqSchemaInput[];
  title?: string;
}) {
  const normalized = faqs
    .map((item) => ({
      question: (item.question ?? item.q ?? "").trim(),
      answer: (item.answer ?? item.a ?? "").trim(),
    }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);

  if (normalized.length === 0) return null;

  const payload = buildFaqSchema(normalized);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}

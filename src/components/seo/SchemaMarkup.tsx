export default function SchemaMarkup({
  nodes,
}: {
  nodes: Array<Record<string, unknown>>;
}) {
  const payload = {
    "@context": "https://schema.org",
    "@graph": nodes,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}

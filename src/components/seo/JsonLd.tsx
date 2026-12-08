type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Renders structured data as a native script tag. `<` is escaped so no payload
 * value can close the tag early (see the Next.js JSON-LD guide).
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

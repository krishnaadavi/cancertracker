export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function medicalPageJsonLd(opts: {
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: opts.name,
    description: opts.description,
    url: `https://braintumorhelp.ai${opts.path}`,
    isPartOf: {
      "@type": "WebSite",
      name: "Brain Cancer Navigator",
      url: "https://braintumorhelp.ai",
    },
    audience: { "@type": "Patient" },
    about: { "@type": "MedicalCondition", name: "Brain tumor" },
  };
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/plain-words" },
  title: 'Plain Words — Type What the Doctor Said, Get It Explained',
  description: 'Paste a word or a line from an MRI or pathology report and get it back in plain language. Curated library first, Muse Ember for the rest — always labeled.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/plain-words",
          name: "Plain Words \u2014 Type What the Doctor Said, Get It Explained \u2014 Brain Cancer Navigator",
          description: "Paste a word or a line from an MRI or pathology report and get it back in plain language. Curated library first, Muse Ember for the rest \u2014 always labeled.",
        })}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/trials" },
  title: 'Brain Tumor Clinical Trials — Live Search of Recruiting Studies',
  description: 'Search live, recruiting brain tumor clinical trials from ClinicalTrials.gov — glioblastoma, glioma, meningioma and more — in plain language.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/trials",
          name: "Brain Tumor Clinical Trials \u2014 Live Search of Recruiting Studies \u2014 Brain Cancer Navigator",
          description: "Search live, recruiting brain tumor clinical trials from ClinicalTrials.gov \u2014 glioblastoma, glioma, meningioma and more \u2014 in plain language.",
        })}
      />
      {children}
    </>
  );
}

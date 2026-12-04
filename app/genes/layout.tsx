import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/genes" },
  title: "Genes & Targeted Options — What Deeper Tumor Testing Can Unlock",
  description:
    "The first pathology report checks only core markers. This page maps gene alterations to what they can unlock — targeted drugs, trial doors, honest status — and the one question to ask before the treatment plan locks: was comprehensive genomic profiling (NGS) run on the tumor tissue?",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/genes",
          name: "Genes & Targeted Options \u2014 What Deeper Tumor Testing Can Unlock \u2014 Brain Cancer Navigator",
          description: "The first pathology report checks only core markers. This page maps gene alterations to what they can unlock \u2014 targeted drugs, trial doors, honest status \u2014 and the one question to ask before the treatment plan locks: was comprehensive genomic profiling (NGS) run on the tumor tissue?",
        })}
      />
      {children}
    </>
  );
}

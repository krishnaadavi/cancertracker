import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/genes" },
  title: "Genes & Targeted Options — What Deeper Tumor Testing Can Unlock",
  description:
    "Gene results beyond the core markers: what alterations like IDH, MGMT, and BRAF can unlock — and why to ask if full genomic profiling (NGS) was run.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/genes",
          name: "Genes & Targeted Options \u2014 What Deeper Tumor Testing Can Unlock \u2014 Brain Cancer Navigator",
          description: "Gene results beyond the core markers: what alterations like IDH, MGMT, and BRAF can unlock — and why to ask if full genomic profiling (NGS) was run.",
        })}
      />
      {children}
    </>
  );
}

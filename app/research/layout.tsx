import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/research" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/research",
          name: "The Research Frontier \u2014 Brain Tumor Research by Type \u2014 Brain Cancer Navigator",
          description: "Brain tumor research by type, in plain words: standard care, what changed in 2023–2026, and what's being tested — every claim sourced and status-graded.",
        })}
      />
      {children}
    </>
  );
}

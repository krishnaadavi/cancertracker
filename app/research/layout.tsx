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
          description: "The state of research for each brain tumor type, in plain words: what standard care is, what changed in 2023\u20132026, and what is being tested \u2014 with an honest status and a source for every claim. Current as of November 2026.",
        })}
      />
      {children}
    </>
  );
}

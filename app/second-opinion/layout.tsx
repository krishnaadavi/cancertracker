import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/second-opinion" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/second-opinion",
          name: "Second Opinion \u2014 How It Actually Works \u2014 Brain Cancer Navigator",
          description: "How to get a brain tumor second opinion, step by step: the DICOM and pathology records centers need, how to request them, and a script for your team.",
        })}
      />
      {children}
    </>
  );
}

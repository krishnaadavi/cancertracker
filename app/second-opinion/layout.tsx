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
          description: "How to get a second opinion for a brain tumor, step by step: what centers need (DICOM imaging, pathology slides), how to request records, remote options, and a script for telling your team.",
        })}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/evidence" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/evidence",
          name: "Evidence & Research \u2014 Keto, Fasting, TTFields, Graded \u2014 Brain Cancer Navigator",
          description: "Keto, fasting, TTFields, supplements and cannabis for brain tumors \u2014 graded honestly: established, emerging, or unproven, with sources.",
        })}
      />
      {children}
    </>
  );
}

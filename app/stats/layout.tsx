import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/stats" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/stats",
          name: "Brain Tumor Statistics \u2014 Brain Cancer Navigator",
          description: "US brain tumor numbers in plain language: malignant vs benign, common types, and survival context \u2014 from ACS, CBTRUS, and NCI.",
        })}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/centers" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/centers",
          name: "Centers & Specialists \u2014 US Brain Tumor Programs \u2014 Brain Cancer Navigator",
          description: "Major US brain tumor programs and verified specialists, with official program and profile links. Not a ranking.",
        })}
      />
      {children}
    </>
  );
}

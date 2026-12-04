import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/journey" },
  title: "The Journey — The Whole Road, As Boxes That Unlock",
  description:
    "The brain tumor road as a visual map: each choice — biopsy, surgery, LITT — un-grays what comes next, plus your family's own checkpoint timeline.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/journey",
          name: "The Journey \u2014 The Whole Road, As Boxes That Unlock \u2014 Brain Cancer Navigator",
          description: "The brain tumor road as a visual map: each choice — biopsy, surgery, LITT — un-grays what comes next, plus your family's own checkpoint timeline.",
        })}
      />
      {children}
    </>
  );
}

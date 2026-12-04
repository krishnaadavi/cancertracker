import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/plain-pictures" },
  title:
    "Plain Pictures — What Am I Looking At in This Brain Scan Image?",
  description:
    "Upload one brain scan slice for a plain orientation: what the picture shows, which structures are visible, and what a single slice cannot tell.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/plain-pictures",
          name: "Plain Pictures \u2014 What Am I Looking At in This Brain Scan Image? \u2014 Brain Cancer Navigator",
          description: "Upload one brain scan slice for a plain orientation: what the picture shows, which structures are visible, and what a single slice cannot tell.",
        })}
      />
      {children}
    </>
  );
}

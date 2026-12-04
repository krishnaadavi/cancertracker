import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/plain-pictures" },
  title:
    "Plain Pictures — What Am I Looking At in This Brain Scan Image?",
  description:
    "Upload one brain scan slice and get a plain orientation: what kind of picture it is, which structures are visible, where an unusual area sits, and what a single slice cannot tell. Orientation, not a reading — the radiologist's report governs.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/plain-pictures",
          name: "Plain Pictures \u2014 What Am I Looking At in This Brain Scan Image? \u2014 Brain Cancer Navigator",
          description: "Upload one brain scan slice and get a plain orientation: what kind of picture it is, which structures are visible, where an unusual area sits, and what a single slice cannot tell. Orientation, not a reading \u2014 the radiologist's report governs.",
        })}
      />
      {children}
    </>
  );
}

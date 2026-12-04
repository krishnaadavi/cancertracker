import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/scan-changes" },
  title: "Scan Changes — What Changed Since the Last Scan?",
  description:
    "Keep your scan reports in an on-device library and compare any two: Muse Ember sorts the differences into new, changed, gone, and same — in plain words, with the measurements quoted exactly.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/scan-changes",
          name: "Scan Changes \u2014 What Changed Since the Last Scan? \u2014 Brain Cancer Navigator",
          description: "Keep your scan reports in an on-device library and compare any two: Muse Ember sorts the differences into new, changed, gone, and same \u2014 in plain words, with the measurements quoted exactly.",
        })}
      />
      {children}
    </>
  );
}

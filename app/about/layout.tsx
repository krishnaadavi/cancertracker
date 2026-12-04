import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About — Who Built This, and What It Is Not",
  description:
    "Who built Brain Cancer Navigator, and what it is not: a family-built guide from published sources, cited on every page, with its AI graded in public.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/about",
          name: "About \u2014 Who Built This, and What It Is Not \u2014 Brain Cancer Navigator",
          description: "Who built Brain Cancer Navigator, and what it is not: a family-built guide from published sources, cited on every page, with its AI graded in public.",
        })}
      />
      {children}
    </>
  );
}

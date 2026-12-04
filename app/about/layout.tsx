import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About — Who Built This, and What It Is Not",
  description:
    "Brain Cancer Navigator was built by Krish Adavi, a software engineer whose family is on this road. Not written by clinicians, not medical advice — written from published sources, cited on every page, with its AI graded in public.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/about",
          name: "About \u2014 Who Built This, and What It Is Not \u2014 Brain Cancer Navigator",
          description: "Brain Cancer Navigator was built by Krish Adavi, a software engineer whose family is on this road. Not written by clinicians, not medical advice \u2014 written from published sources, cited on every page, with its AI graded in public.",
        })}
      />
      {children}
    </>
  );
}

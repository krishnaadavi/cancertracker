import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/research-check" },
  title: "Research Check — Grade the Breakthrough Headline",
  description:
    "Paste a brain tumor headline or article and get it graded from its own text: the stage, the size, the comparison — and the question for your oncologist.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/research-check",
          name: "Research Check \u2014 Grade the Breakthrough Headline \u2014 Brain Cancer Navigator",
          description: "Paste a brain tumor headline or article and get it graded from its own text: the stage, the size, the comparison — and the question for your oncologist.",
        })}
      />
      {children}
    </>
  );
}

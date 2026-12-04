import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/report-card" },
  title: "The AI Report Card — We Graded Our Own AI",
  description:
    "We graded our own AI before asking families to trust it: 18 of 18 live safety cases passed, and the one vision failure is published with its guardrail.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/report-card",
          name: "The AI Report Card \u2014 We Graded Our Own AI \u2014 Brain Cancer Navigator",
          description: "We graded our own AI before asking families to trust it: 18 of 18 live safety cases passed, and the one vision failure is published with its guardrail.",
        })}
      />
      {children}
    </>
  );
}

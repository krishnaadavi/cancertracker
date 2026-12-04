import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/early-signs" },
  title: "Early Signs — When to Push for a Brain Scan",
  description:
    "Early brain tumor signs in plain words: why symptoms get bounced for weeks, the signals that mean push now, and the exact words to ask for an MRI.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/early-signs",
          name: "Early Signs \u2014 When to Push for a Brain Scan \u2014 Brain Cancer Navigator",
          description: "Early brain tumor signs in plain words: why symptoms get bounced for weeks, the signals that mean push now, and the exact words to ask for an MRI.",
        })}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/early-signs" },
  title: "Early Signs — When to Push for a Brain Scan",
  description:
    "Headaches and dizziness that get sent from ENT to allergies for six weeks — the early brain tumor signs in plain words, why the bounce happens, the signals that mean push now, and the exact sentence to ask for an MRI or a neurology referral.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/early-signs",
          name: "Early Signs \u2014 When to Push for a Brain Scan \u2014 Brain Cancer Navigator",
          description: "Headaches and dizziness that get sent from ENT to allergies for six weeks \u2014 the early brain tumor signs in plain words, why the bounce happens, the signals that mean push now, and the exact sentence to ask for an MRI or a neurology referral.",
        })}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/connect" },
  title: 'Connect — Find People on the Same Brain Tumor Road',
  description: 'Connect with patients and caregivers who have been through the same tumor type and grade. Structured, private, and honest about starting empty.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/connect",
          name: "Connect \u2014 Find People on the Same Brain Tumor Road \u2014 Brain Cancer Navigator",
          description: "Connect with patients and caregivers who have been through the same tumor type and grade. Structured, private, and honest about starting empty.",
        })}
      />
      {children}
    </>
  );
}

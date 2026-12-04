import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/my-page" },
  title: 'My Page — Your Brain Tumor Brief & Appointment Questions',
  description: "Your tumor type and grade on one plain page: what it means, the words you'll hear, the treatments discussed, and a builder for appointment questions.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/my-page",
          name: "My Page \u2014 Your Brain Tumor Brief & Appointment Questions \u2014 Brain Cancer Navigator",
          description: "Your tumor type and grade on one plain page: what it means, the words you'll hear, the treatments discussed, and a builder for appointment questions.",
        })}
      />
      {children}
    </>
  );
}

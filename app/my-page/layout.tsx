import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/my-page" },
  title: 'My Page — Your Brain Tumor Brief & Appointment Questions',
  description: 'Your tumor type and grade on one plain page — what it means, the words you will hear, the treatments discussed, and a builder for questions to bring to the appointment.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/my-page",
          name: "My Page \u2014 Your Brain Tumor Brief & Appointment Questions \u2014 Brain Cancer Navigator",
          description: "Your tumor type and grade on one plain page \u2014 what it means, the words you will hear, the treatments discussed, and a builder for questions to bring to the appointment.",
        })}
      />
      {children}
    </>
  );
}

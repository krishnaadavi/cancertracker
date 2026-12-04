import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/visit-brief" },
  title: "Visit Brief — One Printable Page for the Appointment",
  description:
    "Your tumor snapshot, current medicines, where you are in the protocol, the last two weeks of symptoms and seizures, recent milestones, and the questions you checked off — assembled from your own on-device records onto one page to print and bring.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/visit-brief",
          name: "Visit Brief \u2014 One Printable Page for the Appointment \u2014 Brain Cancer Navigator",
          description: "Your tumor snapshot, current medicines, where you are in the protocol, the last two weeks of symptoms and seizures, recent milestones, and the questions you checked off \u2014 assembled from your own on-device records onto one page to print and bring.",
        })}
      />
      {children}
    </>
  );
}

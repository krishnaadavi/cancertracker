import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/visit-brief" },
  title: "Visit Brief — One Printable Page for the Appointment",
  description:
    "One printable page for the appointment, assembled from your own records: medicines, protocol day, recent symptoms and seizures, and your questions.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/visit-brief",
          name: "Visit Brief \u2014 One Printable Page for the Appointment \u2014 Brain Cancer Navigator",
          description: "One printable page for the appointment, assembled from your own records: medicines, protocol day, recent symptoms and seizures, and your questions.",
        })}
      />
      {children}
    </>
  );
}

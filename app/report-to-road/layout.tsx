import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/report-to-road" },
  title: "Report to Road — Your Pathology Report, Mapped",
  description:
    "Paste a pathology report and get a personal map: tumor type, grade, and markers extracted, what's missing named, and questions for your care team.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/report-to-road",
          name: "Report to Road \u2014 Your Pathology Report, Mapped \u2014 Brain Cancer Navigator",
          description: "Paste a pathology report and get a personal map: tumor type, grade, and markers extracted, what's missing named, and questions for your care team.",
        })}
      />
      {children}
    </>
  );
}

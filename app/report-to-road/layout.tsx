import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/report-to-road" },
  title: "Report to Road — Your Pathology Report, Mapped",
  description:
    "Paste the pathology report and Muse Ember extracts what it actually says — tumor type, grade, every marker — names what it does not say, and turns both into the questions to ask your care team.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/report-to-road",
          name: "Report to Road \u2014 Your Pathology Report, Mapped \u2014 Brain Cancer Navigator",
          description: "Paste the pathology report and Muse Ember extracts what it actually says \u2014 tumor type, grade, every marker \u2014 names what it does not say, and turns both into the questions to ask your care team.",
        })}
      />
      {children}
    </>
  );
}

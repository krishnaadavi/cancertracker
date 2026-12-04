import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/journey" },
  title: "The Journey — The Whole Road, As Boxes That Unlock",
  description:
    "The brain tumor road as a visual map: a scan found something, the tissue answer, the name, the first treatment move — each choice un-grays the boxes that come with it, including branches like LITT cleanup surgery or Radiation Plan Ready. Plus your family's own checkpoint timeline (biopsy day, ICU to recovery, discharge) and rounds notes, stored only on your device.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/journey",
          name: "The Journey \u2014 The Whole Road, As Boxes That Unlock \u2014 Brain Cancer Navigator",
          description: "The brain tumor road as a visual map: a scan found something, the tissue answer, the name, the first treatment move \u2014 each choice un-grays the boxes that come with it, including branches like LITT cleanup surgery or Radiation Plan Ready. Plus your family's own checkpoint timeline (biopsy day, ICU to recovery, discharge) and rounds notes, stored only on your device.",
        })}
      />
      {children}
    </>
  );
}

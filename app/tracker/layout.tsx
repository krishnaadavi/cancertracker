import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/tracker" },
  title: 'Tracker — Seizure Log, Medicines & Steroid Taper, Symptom Diary',
  description: 'The daily record families actually keep: seizures, medicines and steroid tapers, symptoms. Stored on your device — with an optional account copy if you sign in — and ready to copy for your care team.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/tracker",
          name: "Tracker \u2014 Seizure Log, Medicines & Steroid Taper, Symptom Diary \u2014 Brain Cancer Navigator",
          description: "The daily record families actually keep: seizures, medicines and steroid tapers, symptoms. Stored on your device \u2014 with an optional account copy if you sign in \u2014 and ready to copy for your care team.",
        })}
      />
      {children}
    </>
  );
}

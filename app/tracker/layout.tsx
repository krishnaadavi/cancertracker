import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/tracker" },
  title: 'Tracker — Seizure Log, Medicines & Steroid Taper, Symptom Diary',
  description: 'The daily record families keep: seizures, medicines and steroid tapers, symptoms — stored on your device, ready to copy for your care team.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/tracker",
          name: "Tracker \u2014 Seizure Log, Medicines & Steroid Taper, Symptom Diary \u2014 Brain Cancer Navigator",
          description: "The daily record families keep: seizures, medicines and steroid tapers, symptoms — stored on your device, ready to copy for your care team.",
        })}
      />
      {children}
    </>
  );
}

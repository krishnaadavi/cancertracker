import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Tracker — Seizure Log, Medicines & Steroid Taper, Symptom Diary',
  description: 'The daily record families actually keep: seizures, medicines and steroid tapers, symptoms. Stored only on your device, never sent anywhere — copy a summary for your care team.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

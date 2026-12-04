import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/start" },
  title: "Start Here — The First Two Weeks, In Order",
  description:
    "Diagnosed in the last few days? This is the sequence: name the tumor in plain words, learn the words you will hear, gather your records, walk in with questions, know the red flags, and tell people once. Six steps, in order, each one short.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/start",
          name: "Start Here \u2014 The First Two Weeks, In Order \u2014 Brain Cancer Navigator",
          description: "Diagnosed in the last few days? This is the sequence: name the tumor in plain words, learn the words you will hear, gather your records, walk in with questions, know the red flags, and tell people once. Six steps, in order, each one short.",
        })}
      />
      {children}
    </>
  );
}

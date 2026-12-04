import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/community" },
  title: 'Community — Questions Brain Tumor Families Actually Ask',
  description: 'Post-op care, LITT, telling family, caregiver exhaustion: the questions brain tumor families ask each other, with curated answers and links that go deeper.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/community",
          name: "Community \u2014 Questions Brain Tumor Families Actually Ask \u2014 Brain Cancer Navigator",
          description: "Post-op care, LITT, telling family, caregiver exhaustion: the questions brain tumor families ask each other, with curated answers and links that go deeper.",
        })}
      />
      {children}
    </>
  );
}

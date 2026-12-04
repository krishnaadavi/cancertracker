import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/anatomy" },
  title: 'Brain Anatomy in Plain Words — Lobes, Ventricles & What Each Part Does',
  description: 'The brain in plain words: the lobes, ventricles, and brainstem — what each part does, and what changes when a tumor grows there.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/anatomy",
          name: "Brain Anatomy in Plain Words \u2014 Lobes, Ventricles & What Each Part Does \u2014 Brain Cancer Navigator",
          description: "The brain in plain words: the lobes, ventricles, and brainstem — what each part does, and what changes when a tumor grows there.",
        })}
      />
      {children}
    </>
  );
}

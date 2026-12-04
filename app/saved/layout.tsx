import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/saved" },
  title: 'Saved — Your Pages, Terms & Preferences on This Device',
  description: 'Everything you starred — pathways, glossary terms, trials — plus the situation you saved, kept on this device only.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/saved",
          name: "Saved \u2014 Your Pages, Terms & Preferences on This Device \u2014 Brain Cancer Navigator",
          description: "Everything you starred \u2014 pathways, glossary terms, trials \u2014 plus the situation you saved, kept on this device only.",
        })}
      />
      {children}
    </>
  );
}

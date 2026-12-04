import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/glossary" },
  title: 'Brain Tumor Glossary — Medical Words in Plain Language',
  description: 'Every word on a brain tumor report or in the clinic room — edema, glioma, LITT, resection and 50+ more — explained in plain language, with questions to ask.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/glossary",
          name: "Brain Tumor Glossary \u2014 Medical Words in Plain Language \u2014 Brain Cancer Navigator",
          description: "Every word on a brain tumor report or in the clinic room \u2014 edema, glioma, LITT, resection and 50+ more \u2014 explained in plain language, with questions to ask.",
        })}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/research-check" },
  title: "Research Check — Grade the Breakthrough Headline",
  description:
    "Paste a brain-tumor headline, article, or press release and Muse Ember grades what its own text actually shows: the stage, the size, the comparison, who it was for — and the one question to bring to your oncologist.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/research-check",
          name: "Research Check \u2014 Grade the Breakthrough Headline \u2014 Brain Cancer Navigator",
          description: "Paste a brain-tumor headline, article, or press release and Muse Ember grades what its own text actually shows: the stage, the size, the comparison, who it was for \u2014 and the one question to bring to your oncologist.",
        })}
      />
      {children}
    </>
  );
}

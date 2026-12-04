import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/ask" },
  title: "Ask the Navigator — Answers From This Site's Pages Only",
  description:
    "Ask a brain-tumor question in plain words. Muse Ember answers only from Brain Cancer Navigator's own curated pages and names the page each answer came from. If the site doesn't cover it, Ask says so — nothing invented, nothing from the open web.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/ask",
          name: "Ask the Navigator \u2014 Answers From This Site's Pages Only \u2014 Brain Cancer Navigator",
          description: "Ask a brain-tumor question in plain words. Muse Ember answers only from Brain Cancer Navigator's own curated pages and names the page each answer came from. If the site doesn't cover it, Ask says so \u2014 nothing invented, nothing from the open web.",
        })}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/ask" },
  title: "Ask the Navigator — Answers From This Site's Pages Only",
  description:
    "Ask a brain tumor question in plain words. Answers come only from this site's own pages, with the source page named — if it isn't covered, Ask says so.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/ask",
          name: "Ask the Navigator \u2014 Answers From This Site's Pages Only \u2014 Brain Cancer Navigator",
          description: "Ask a brain tumor question in plain words. Answers come only from this site's own pages, with the source page named — if it isn't covered, Ask says so.",
        })}
      />
      {children}
    </>
  );
}

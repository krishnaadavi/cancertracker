import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy — What This Site Keeps, And What It Never Sees",
  description:
    "Exactly what Brain Cancer Navigator stores, where, and how to delete it: no account needed, no tracking — signing in only adds a copy that follows you.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/privacy",
          name: "Privacy \u2014 What This Site Keeps, And What It Never Sees \u2014 Brain Cancer Navigator",
          description: "Exactly what Brain Cancer Navigator stores, where, and how to delete it: no account needed, no tracking — signing in only adds a copy that follows you.",
        })}
      />
      {children}
    </>
  );
}

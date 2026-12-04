import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy — What This Site Keeps, And What It Never Sees",
  description:
    "Brain Cancer Navigator works with no account and no tracking. If you choose to sign in, your journey and tracker are saved under your email so they follow you across devices. This page says exactly what is stored, where, and how to have it deleted.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/privacy",
          name: "Privacy \u2014 What This Site Keeps, And What It Never Sees \u2014 Brain Cancer Navigator",
          description: "Brain Cancer Navigator works with no account and no tracking. If you choose to sign in, your journey and tracker are saved under your email so they follow you across devices. This page says exactly what is stored, where, and how to have it deleted.",
        })}
      />
      {children}
    </>
  );
}

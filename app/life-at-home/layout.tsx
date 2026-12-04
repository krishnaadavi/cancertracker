import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/life-at-home" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/life-at-home",
          name: "Life at Home \u2014 Home Care, Behavior & Memory Changes \u2014 Brain Cancer Navigator",
          description: "Brain tumor home care checklists and a by-cause guide to behavior and memory changes: steroids, fatigue, location, and what actually helps.",
        })}
      />
      {children}
    </>
  );
}

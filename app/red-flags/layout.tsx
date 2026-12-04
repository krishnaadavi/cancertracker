import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/red-flags" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/red-flags",
          name: "Red Flags \u2014 When to Call the Care Team Now \u2014 Brain Cancer Navigator",
          description: "Brain tumor red flags in plain words: a seizure, fever after surgery, a worsening headache, new confusion \u2014 what needs a call now, and what can wait for the next visit.",
        })}
      />
      {children}
    </>
  );
}

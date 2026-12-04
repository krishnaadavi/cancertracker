import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

const DESCRIPTION =
  "The Atlas: every topic on the brain tumor road in one map — the diagnosis path, tumor types and grades, treatments, and the words from the ward, each explained in plain words.";

export const metadata: Metadata = {
  title: "The Atlas — Every Topic on the Road, Mapped",
  description: DESCRIPTION,
  alternates: { canonical: "/atlas" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/atlas",
          name: "The Atlas — Brain Cancer Navigator",
          description: DESCRIPTION,
        })}
      />
      {children}
    </>
  );
}

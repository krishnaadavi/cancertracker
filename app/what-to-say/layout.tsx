import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/what-to-say" },
  title: "What to Say — and How to Help",
  description:
    "For the friends, family, and coworkers of someone with a brain tumor: what to say instead of the lines that land wrong, help that actually helps, and copy-paste texts for week 1, week 6, and month 6.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/what-to-say",
          name: "What to Say \u2014 and How to Help \u2014 Brain Cancer Navigator",
          description: "For the friends, family, and coworkers of someone with a brain tumor: what to say instead of the lines that land wrong, help that actually helps, and copy-paste texts for week 1, week 6, and month 6.",
        })}
      />
      {children}
    </>
  );
}

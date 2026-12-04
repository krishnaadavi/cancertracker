import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/between-scans" },
  title: "Between Scans — Life on Watch, In Plain Words",
  description:
    "After treatment, the plan becomes watching: scheduled MRIs, the word 'stable', scanxiety, and the family's job in the intervals. The surveillance stage of the brain tumor road, explained plainly.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/between-scans",
          name: "Between Scans \u2014 Life on Watch, In Plain Words \u2014 Brain Cancer Navigator",
          description: "After treatment, the plan becomes watching: scheduled MRIs, the word 'stable', scanxiety, and the family's job in the intervals. The surveillance stage of the brain tumor road, explained plainly.",
        })}
      />
      {children}
    </>
  );
}

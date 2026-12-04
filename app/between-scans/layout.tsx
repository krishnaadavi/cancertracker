import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/between-scans" },
  title: "Between Scans — Life on Watch, In Plain Words",
  description:
    "Life between scans, explained: the MRI rhythm, why 'stable' is the good word, pseudoprogression, and how families handle scanxiety.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/between-scans",
          name: "Between Scans \u2014 Life on Watch, In Plain Words \u2014 Brain Cancer Navigator",
          description: "Life between scans, explained: the MRI rhythm, why 'stable' is the good word, pseudoprogression, and how families handle scanxiety.",
        })}
      />
      {children}
    </>
  );
}

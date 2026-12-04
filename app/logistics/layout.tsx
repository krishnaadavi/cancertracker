import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/logistics" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/logistics",
          name: "Logistics & Support \u2014 Insurance Appeals, FMLA, Disability, Travel \u2014 Brain Cancer Navigator",
          description: "The non-medical work of a brain tumor, in plain steps: insurance appeals, FMLA, disability, travel and lodging, telling the kids, telling an employer \u2014 and who to call first.",
        })}
      />
      {children}
    </>
  );
}

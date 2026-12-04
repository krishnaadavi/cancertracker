import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/what-to-expect" },
  title: "What to Expect — Side Effects, In Plain Words",
  description:
    "What radiation, TMZ, steroids, surgery, seizure medicines, and TTFields actually feel like — when effects peak, what helps, and what should become a phone call. Written for the night before treatment starts, including the behavior changes families are warned about.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/what-to-expect",
          name: "What to Expect \u2014 Side Effects, In Plain Words \u2014 Brain Cancer Navigator",
          description: "What radiation, TMZ, steroids, surgery, seizure medicines, and TTFields actually feel like \u2014 when effects peak, what helps, and what should become a phone call. Written for the night before treatment starts, including the behavior changes families are warned about.",
        })}
      />
      {children}
    </>
  );
}

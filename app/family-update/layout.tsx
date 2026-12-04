import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/family-update" },
  title: 'Family Update — One Message That Updates Everyone',
  description: 'Compose one clear family update — what happened, what it means, what happens next — and copy it to any group chat, so you stop repeating the hardest news.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/family-update",
          name: "Family Update \u2014 One Message That Updates Everyone \u2014 Brain Cancer Navigator",
          description: "Compose one clear family update \u2014 what happened, what it means, what happens next \u2014 and copy it to any group chat, so you stop repeating the hardest news.",
        })}
      />
      {children}
    </>
  );
}

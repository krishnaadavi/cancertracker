import type { Metadata } from "next";
import { JsonLd, medicalPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/start" },
  title: "Start Here — The First Two Weeks, In Order",
  description:
    "Diagnosed in the last few days? Six short steps in order: name it plainly, learn the words, gather records, prepare questions, know the red flags.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={medicalPageJsonLd({
          path: "/start",
          name: "Start Here \u2014 The First Two Weeks, In Order \u2014 Brain Cancer Navigator",
          description: "Diagnosed in the last few days? Six short steps in order: name it plainly, learn the words, gather records, prepare questions, know the red flags.",
        })}
      />
      {children}
    </>
  );
}

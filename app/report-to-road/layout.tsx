import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Report to Road — Your Pathology Report, Mapped",
  description:
    "Paste the pathology report and Muse Ember extracts what it actually says — tumor type, grade, every marker — names what it does not say, and turns both into the questions to ask your care team.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

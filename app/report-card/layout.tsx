import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The AI Report Card — We Graded Our Own AI",
  description:
    "Before asking families to trust Muse Ember with scan reports and pathology, we tested it against its own safety rails: 14 live adversarial cases and a vision grid. 14 of 14 live cases passed; one vision failure is published here with the guardrail it produced.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

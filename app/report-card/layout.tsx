import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The AI Report Card — We Graded Our Own AI",
  description:
    "Before asking families to trust Muse Ember with scan reports and pathology, we tested it against its own safety rails: 18 live adversarial cases and a vision grid. 18 of 18 live cases passed; one vision failure is published here with the guardrail it produced.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

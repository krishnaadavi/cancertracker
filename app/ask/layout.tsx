import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ask the Navigator — Answers From This Site's Pages Only",
  description:
    "Ask a brain-tumor question in plain words. Muse Ember answers only from Brain Cancer Navigator's own curated pages and names the page each answer came from. If the site doesn't cover it, Ask says so — nothing invented, nothing from the open web.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

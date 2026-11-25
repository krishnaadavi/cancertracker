import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Plain Words — Type What the Doctor Said, Get It Explained',
  description: 'Paste a word or a line from an MRI or pathology report and get it back in plain language. Curated library first, Muse Ember for the rest — always labeled.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

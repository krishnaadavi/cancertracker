import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Genes & Targeted Options — What Deeper Tumor Testing Can Unlock",
  description:
    "The first pathology report checks only core markers. This page maps gene alterations to what they can unlock — targeted drugs, trial doors, honest status — and the one question to ask before the treatment plan locks: was comprehensive genomic profiling (NGS) run on the tumor tissue?",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

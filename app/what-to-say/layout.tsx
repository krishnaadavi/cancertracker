import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What to Say — and How to Help",
  description:
    "For the friends, family, and coworkers of someone with a brain tumor: what to say instead of the lines that land wrong, help that actually helps, and copy-paste texts for week 1, week 6, and month 6.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

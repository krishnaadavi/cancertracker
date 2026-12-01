import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research Check — Grade the Breakthrough Headline",
  description:
    "Paste a brain-tumor headline, article, or press release and Muse Ember grades what its own text actually shows: the stage, the size, the comparison, who it was for — and the one question to bring to your oncologist.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

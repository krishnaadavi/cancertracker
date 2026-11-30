import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scan Changes — What Changed Since the Last Scan?",
  description:
    "Keep your scan reports in an on-device library and compare any two: Muse Ember sorts the differences into new, changed, gone, and same — in plain words, with the measurements quoted exactly.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

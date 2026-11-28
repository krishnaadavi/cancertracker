import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start Here — The First Two Weeks, In Order",
  description:
    "Diagnosed in the last few days? This is the sequence: name the tumor in plain words, learn the words you will hear, gather your records, walk in with questions, know the red flags, and tell people once. Six steps, in order, each one short.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

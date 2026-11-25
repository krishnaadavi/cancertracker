import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Community — Questions Brain Tumor Families Actually Ask',
  description: 'Post-op care, LITT, telling family, caregiver exhaustion: the questions brain tumor families ask each other, with curated answers and links that go deeper.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

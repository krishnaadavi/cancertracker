import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Plain Pictures — What Am I Looking At in This Brain Scan Image?",
  description:
    "Upload one brain scan slice and get a plain orientation: what kind of picture it is, which structures are visible, where an unusual area sits, and what a single slice cannot tell. Orientation, not a reading — the radiologist's report governs.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

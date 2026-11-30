import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visit Brief — One Printable Page for the Appointment",
  description:
    "Your tumor snapshot, current medicines, where you are in the protocol, the last two weeks of symptoms and seizures, recent milestones, and the questions you checked off — assembled from your own on-device records onto one page to print and bring.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

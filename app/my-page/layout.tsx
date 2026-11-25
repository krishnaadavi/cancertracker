import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'My Page — Your Brain Tumor Brief & Appointment Questions',
  description: 'Your tumor type and grade on one plain page — what it means, the words you will hear, the treatments discussed, and a builder for questions to bring to the appointment.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

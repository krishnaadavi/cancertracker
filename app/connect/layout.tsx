import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Connect — Find People on the Same Brain Tumor Road',
  description: 'Connect with patients and caregivers who have been through the same tumor type and grade. Structured, private, and honest about starting empty.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

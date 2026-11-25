import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Brain Tumor Glossary — Medical Words in Plain Language',
  description: 'Every word on a brain tumor report or in the clinic room — edema, glioma, LITT, resection and 50+ more — explained in plain language, with questions to ask.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Saved — Your Pages, Terms & Preferences on This Device',
  description: 'Everything you starred — pathways, glossary terms, trials — plus the situation you saved, kept on this device only.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

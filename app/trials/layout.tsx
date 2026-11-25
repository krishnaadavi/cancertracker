import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Brain Tumor Clinical Trials — Live Search of Recruiting Studies',
  description: 'Search live, recruiting brain tumor clinical trials from ClinicalTrials.gov — glioblastoma, glioma, meningioma and more — in plain language.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Brain Anatomy in Plain Words — Lobes, Ventricles & What Each Part Does',
  description: 'See the brain the way families need it: frontal, temporal and other lobes, the ventricles and fluid, the brainstem — what each part does and what changes when a tumor is there.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

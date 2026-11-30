import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Between Scans — Life on Watch, In Plain Words",
  description:
    "After treatment, the plan becomes watching: scheduled MRIs, the word 'stable', scanxiety, and the family's job in the intervals. The surveillance stage of the brain tumor road, explained plainly.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

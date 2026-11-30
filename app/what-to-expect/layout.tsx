import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What to Expect — Side Effects, In Plain Words",
  description:
    "What radiation, TMZ, steroids, surgery, seizure medicines, and TTFields actually feel like — when effects peak, what helps, and what should become a phone call. Written for the night before treatment starts, including the behavior changes families are warned about.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

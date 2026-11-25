import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Family Update — One Message That Updates Everyone',
  description: 'Compose one clear family update — what happened, what it means, what happens next — and copy it to any group chat, so you stop repeating the hardest news.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

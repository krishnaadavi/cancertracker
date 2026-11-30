"use client";

import { SessionProvider } from "next-auth/react";
import { StateSync } from "@/components/StateSync";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <StateSync />
      {children}
    </SessionProvider>
  );
}

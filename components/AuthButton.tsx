"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export function AuthButton({ className = "" }: { className?: string }) {
  const { data: session, status } = useSession();
  const cls = ["nav-cta", "auth-btn", className].filter(Boolean).join(" ");
  if (status === "loading") return null;
  if (session?.user) {
    const name = session.user.name?.split(" ")[0] ?? "there";
    return (
      <button
        type="button"
        className={cls}
        onClick={() => signOut()}
        title={session.user.email ?? undefined}
      >
        {name} · Sign out
      </button>
    );
  }
  return (
    <button
      type="button"
      className={cls}
      onClick={() => signIn("google")}
      title="Optional — sign in so your journey and tracker follow you across devices. Everything works without it."
    >
      Sign in
    </button>
  );
}

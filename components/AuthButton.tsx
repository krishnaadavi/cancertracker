"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export function AuthButton() {
  const { data: session, status } = useSession();
  if (status === "loading") return null;
  if (session?.user) {
    const name = session.user.name?.split(" ")[0] ?? "there";
    return (
      <button
        type="button"
        className="nav-cta auth-btn"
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
      className="nav-cta auth-btn"
      onClick={() => signIn("google")}
      title="Optional — sign in so your journey and tracker follow you across devices. Everything works without it."
    >
      Sign in
    </button>
  );
}

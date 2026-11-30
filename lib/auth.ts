import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

// Sign-in is optional everywhere on this site. It exists for one reason:
// a family's journey, tracker, and saved pages live in their browser by
// default, and signing in lets that same state follow them across devices
// (see lib/state-keys.ts and app/api/my-state). No page requires it.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  session: { strategy: "jwt" },
});

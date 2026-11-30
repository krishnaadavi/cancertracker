import type { Metadata } from "next";
import Link from "next/link";
import { DOORS } from "@/lib/site";

export const metadata: Metadata = {
  title: "That page isn't here",
  description:
    "That page isn't on Brain Cancer Navigator — but everything else is one tap away: the Pathway Atlas, Plain Words, and the four doors.",
};

export default function NotFound() {
  return (
    <div>
      <h1>That page isn&rsquo;t here</h1>
      <p className="lede">
        The link may have moved, or the address may have a typo in it. No
        harm done — everything on this site is one or two taps away, and
        nothing here needs an account.
      </p>

      <h2>Start again from the path</h2>
      <p>
        <Link href="/">
          <strong>Pathway Atlas (Explore)</strong>
        </Link>{" "}
        — every brain tumor has a path; walk it one branch at a time, from
        the homepage.
      </p>
      <p>
        <Link href="/plain-words">
          <strong>Plain Words</strong>
        </Link>{" "}
        — type what the doctor said, and get it back in plain language.
      </p>

      <h2>Or pick a door</h2>
      {DOORS.map((door) => (
        <p key={door.id}>
          <Link href={door.links[0].href}>
            <strong>{door.title}</strong>
          </Link>{" "}
          — {door.promise}
        </p>
      ))}

      <p className="small">
        If you followed a link from inside this site and landed here, the
        page it pointed to is gone — the doors above cover everything the
        site has.
      </p>
    </div>
  );
}

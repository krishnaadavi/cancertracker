import Link from "next/link";
import { DISCLAIMER } from "@/lib/data";
import "./globals.css";

export const metadata = {
  title: "CancerTracker — brain cancer, explained plainly",
  description:
    "Brain cancer, explained plainly, on one page: the words, the pathways, the questions, the trials — and people on the same road.",
};

const NAV = [
  { href: "/", label: "Explore" },
  { href: "/my-page", label: "My Page" },
  { href: "/plain-words", label: "Plain Words" },
  { href: "/glossary", label: "Glossary" },
  { href: "/anatomy", label: "Anatomy" },
  { href: "/trials", label: "Trials" },
  { href: "/saved", label: "Saved" },
  { href: "/connect", label: "Connect" },
  { href: "/community", label: "Community" },
  { href: "/centers", label: "Centers" },
  { href: "/stats", label: "Stats" },
  { href: "/life-at-home", label: "Life at Home" },
  { href: "/evidence", label: "Evidence" },
  { href: "/tracker", label: "Tracker" },
  { href: "/second-opinion", label: "Second Opinion" },
  { href: "/logistics", label: "Logistics" },
  { href: "/family-update", label: "Family Update" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            CancerTracker
          </Link>
          <p className="brand-sub">Brain cancer, explained plainly, on one page.</p>
          <nav className="main-nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="page">{children}</main>
        <footer className="site-footer">
          <p className="disclaimer">{DISCLAIMER}</p>
          <p>
            <Link href="/red-flags">Red flags — when to call now</Link>
            {" · "}
            Built for the Muse Ember Hackathon, Nov 23 – Dec 2, 2026.
          </p>
        </footer>
      </body>
    </html>
  );
}

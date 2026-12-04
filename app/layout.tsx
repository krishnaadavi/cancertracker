import type { Metadata } from "next";
import Link from "next/link";
import { DISCLAIMER } from "@/lib/data";
import { DOORS, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, YOUR_PAGES } from "@/lib/site";
import { NavCloser } from "@/components/NavCloser";
import { Providers } from "@/components/Providers";
import { AuthButton } from "@/components/AuthButton";
import { ComfortToggle } from "@/components/ComfortToggle";
import { COMFORT_BOOT_SCRIPT } from "@/lib/comfort";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "Brain Cancer Navigator — the whole road, navigated in plain words",
    template: "%s — Brain Cancer Navigator",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Brain Cancer Navigator — the whole road, navigated in plain words",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Brain Cancer Navigator — the whole road, navigated in plain words",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Script id="comfort-boot" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: COMFORT_BOOT_SCRIPT }} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
          }}
        />
        <Providers>
        <header className="site-header">
          <div className="header-inner">
            <div className="brand-row">
              <Link href="/" className="brand-mark" aria-label="Brain Cancer Navigator — home">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo-road.png" alt="" width={54} height={54} />
              </Link>
              <div>
                <Link href="/" className="brand">
                  Brain Cancer Navigator
                </Link>
                <p className="brand-sub">{SITE_TAGLINE}</p>
              </div>
            </div>
            <nav className="main-nav" aria-label="Main">
              <NavCloser />
              <Link
                href="/red-flags"
                className="nav-alert"
                title="The symptoms that mean call the care team right now"
              >
                Red Flags
              </Link>
              <Link href="/plain-words" className="nav-cta">
                Plain Words
              </Link>
              {DOORS.map((door) => (
                <details key={door.id} className="nav-group">
                  <summary>{door.title}</summary>
                  <div className="nav-panel">
                    <p className="nav-promise">{door.promise}</p>
                    {door.links.map((l) => (
                      <Link key={l.href + l.label} href={l.href} className="nav-panel-link">
                        <strong>{l.label}</strong>
                        <span>{l.blurb}</span>
                      </Link>
                    ))}
                  </div>
                </details>
              ))}
              <Link href="/tracker" className="nav-cta">
                Tracker
              </Link>
              <AuthButton />
              <ComfortToggle />
            </nav>
          </div>
        </header>
        <main className="page">{children}</main>
        <footer className="site-footer">
          <nav className="footer-sitemap" aria-label="All pages">
            {DOORS.map((door) => (
              <div key={door.id} className="footer-col">
                <h3>{door.title}</h3>
                <ul>
                  {door.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="footer-col">
              <h3>Your pages</h3>
              <ul>
                {YOUR_PAGES.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/red-flags">Red flags — when to call now</Link>
                </li>
              </ul>
            </div>
          </nav>
          <p className="disclaimer">{DISCLAIMER}</p>
          <p>
            Statistics are cited to their sources on each page (American
            Cancer Society, CBTRUS, NCI). Explanations are curated, and
            Muse Ember answers are labeled where they appear. No account is
            needed anywhere on this site. Your journey, tracker, and saved
            pages live in your browser; if you choose to sign in, they are
            also saved to your account so the same road is there on any
            device you use.
          </p>
          <p>
            Brain Cancer Navigator — built by a family on this road, for
            families on this road. <Link href="/about">About</Link> ·{" "}
            <Link href="/privacy">Privacy</Link> ·{" "}
            <Link href="/report-card">The AI Report Card</Link>
          </p>
        </footer>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOORS, SITE_NAME, SITE_TAGLINE, YOUR_PAGES } from "@/lib/site";
import { AuthButton } from "@/components/AuthButton";
import { ComfortToggle } from "@/components/ComfortToggle";

// Doors with more than 5 links switch to a two-column desktop dropdown so tall
// menus like Understand (13 links) never clip past the viewport bottom.
const WIDE_THRESHOLD = 5;
const RIGHT_ALIGNED_DOORS = new Set(["live", "connect"]);

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  function closeAllDropdowns(keep: HTMLDetailsElement | null = null) {
    document
      .querySelectorAll<HTMLDetailsElement>("details.nav-group[open]")
      .forEach((g) => {
        if (g !== keep) g.open = false;
      });
  }

  // Keep open desktop dropdown panels safely within viewport bounds
  // (horizontally and vertically, even at Large / Largest Comfort text sizes).
  function clampPanelToViewport(group: HTMLDetailsElement) {
    const panel = group.querySelector<HTMLElement>(".nav-panel");
    if (!panel) return;
    panel.style.transform = "";
    panel.style.maxHeight = "";

    // Only apply horizontal translation on desktop where panels are positioned
    // relative to their trigger pill.
    const isMobile = window.matchMedia("(max-width: 920px)").matches;
    const rect = panel.getBoundingClientRect();
    const pad = 12;

    const availableHeight = Math.max(200, window.innerHeight - rect.top - pad);
    panel.style.maxHeight = `${Math.floor(availableHeight)}px`;

    if (!isMobile) {
      let shiftX = 0;
      if (rect.right > window.innerWidth - pad) {
        shiftX = window.innerWidth - pad - rect.right;
      }
      if (rect.left + shiftX < pad) {
        shiftX += pad - (rect.left + shiftX);
      }
      if (Math.abs(shiftX) > 0.5) {
        panel.style.transform = `translateX(${Math.round(shiftX)}px)`;
      }
    }
  }

  // Close drawer and dropdowns on navigation.
  useEffect(() => {
    setDrawerOpen(false);
    closeAllDropdowns(null);
  }, [pathname]);

  // Global click-outside, Escape key, and accordion toggle behavior for
  // native <details class="nav-group"> dropdowns.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const open = document.querySelectorAll<HTMLDetailsElement>(
        "details.nav-group[open]"
      );
      if (open.length === 0) return;
      const target = e.target as HTMLElement;
      const inGroup = target.closest("details.nav-group");
      const onPanelLink = target.closest(".nav-panel a");
      if (!inGroup || onPanelLink) {
        closeAllDropdowns(null);
      }
    }

    function onToggle(e: Event) {
      const g = e.target as HTMLDetailsElement;
      if (!g.classList?.contains("nav-group")) return;
      if (g.open) {
        closeAllDropdowns(g);
        setDrawerOpen(false);
        requestAnimationFrame(() => clampPanelToViewport(g));
      } else {
        const panel = g.querySelector<HTMLElement>(".nav-panel");
        if (panel) {
          panel.style.transform = "";
          panel.style.maxHeight = "";
        }
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeAllDropdowns(null);
        setDrawerOpen((wasOpen) => {
          if (wasOpen) {
            requestAnimationFrame(() => menuBtnRef.current?.focus());
          }
          return false;
        });
      }
    }

    function onResize() {
      const open = document.querySelector<HTMLDetailsElement>(
        "details.nav-group[open]"
      );
      if (open) clampPanelToViewport(open);
    }

    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Lock background page scroll while mobile drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <div className="brand-row">
          <Link href="/" className="brand-link">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-road.png"
              alt=""
              width={54}
              height={54}
              className="brand-logo"
            />
            <span className="brand-text">
              <span className="brand">{SITE_NAME}</span>
              <span className="brand-sub">{SITE_TAGLINE}</span>
            </span>
          </Link>

          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => {
              closeAllDropdowns(null);
              setDrawerOpen((v) => !v);
            }}
          >
            <span className="mobile-menu-icon" aria-hidden="true">
              {drawerOpen ? "✕" : "☰"}
            </span>
            <span>Menu</span>
          </button>
        </div>

        <nav className="main-nav" aria-label="Main">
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
          {DOORS.map((door) => {
            const isWide = door.links.length > WIDE_THRESHOLD;
            const isRight = RIGHT_ALIGNED_DOORS.has(door.id);
            return (
              <details
                key={door.id}
                className={`nav-group nav-door${isRight ? " nav-group-right" : ""}`}
              >
                <summary>{door.title}</summary>
                <div className={`nav-panel${isWide ? " nav-panel-wide" : ""}`}>
                  <p className="nav-promise">{door.promise}</p>
                  <div className={isWide ? "nav-panel-grid" : "nav-panel-list"}>
                    {door.links.map((l) => (
                      <Link
                        key={l.href + l.label}
                        href={l.href}
                        className="nav-panel-link"
                      >
                        <strong>{l.label}</strong>
                        <span>{l.blurb}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </details>
            );
          })}
          <Link href="/tracker" className="nav-cta nav-desktop-only">
            Tracker
          </Link>
          <AuthButton className="nav-desktop-only" />
          <ComfortToggle />
        </nav>
      </div>

      {/* Mobile navigation drawer for the four doors, Tracker, and Sign in */}
      {drawerOpen && (
        <div className="mobile-drawer-layer" role="presentation">
          <div
            className="mobile-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="mobile-drawer-head">
              <span className="mobile-drawer-title">All sections</span>
              <button
                type="button"
                className="mobile-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false);
                  requestAnimationFrame(() => menuBtnRef.current?.focus());
                }}
              >
                ✕ Close
              </button>
            </div>

            <div className="mobile-drawer-actions">
              <Link
                href="/tracker"
                className="drawer-pill-primary"
                onClick={() => setDrawerOpen(false)}
              >
                Tracker
              </Link>
              <AuthButton className="drawer-auth-btn" />
            </div>

            <nav className="mobile-drawer-nav" aria-label="Mobile menu sections">
              {DOORS.map((door) => (
                <details key={door.id} className="drawer-door">
                  <summary>
                    <span className="drawer-door-title">{door.title}</span>
                    <span className="drawer-door-count">
                      {door.links.length}
                    </span>
                  </summary>
                  <div className="drawer-door-body">
                    <p className="drawer-door-promise">{door.promise}</p>
                    {door.links.map((l) => (
                      <Link
                        key={l.href + l.label}
                        href={l.href}
                        className="drawer-link"
                        onClick={() => setDrawerOpen(false)}
                      >
                        <strong>{l.label}</strong>
                        <span>{l.blurb}</span>
                      </Link>
                    ))}
                  </div>
                </details>
              ))}
            </nav>

            <div className="mobile-drawer-foot">
              {YOUR_PAGES.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  onClick={() => setDrawerOpen(false)}
                >
                  {p.label}
                </Link>
              ))}
              <Link href="/about" onClick={() => setDrawerOpen(false)}>
                About
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

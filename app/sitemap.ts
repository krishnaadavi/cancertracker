import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { atlasNodes } from "@/lib/atlas";

const STATIC_ROUTES = [
  "/",
  "/about",
  "/anatomy",
  "/ask",
  "/atlas",
  "/between-scans",
  "/centers",
  "/community",
  "/connect",
  "/early-signs",
  "/evidence",
  "/family-update",
  "/genes",
  "/glossary",
  "/journey",
  "/life-at-home",
  "/logistics",
  "/my-page",
  "/plain-pictures",
  "/plain-words",
  "/privacy",
  "/red-flags",
  "/report-card",
  "/report-to-road",
  "/research",
  "/research-check",
  "/saved",
  "/scan-changes",
  "/second-opinion",
  "/start",
  "/stats",
  "/tracker",
  "/trials",
  "/visit-brief",
  "/what-to-expect",
  "/what-to-say",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
  const nodes: MetadataRoute.Sitemap = atlasNodes.map((node) => ({
    url: `${SITE_URL}/node/${node.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...nodes];
}

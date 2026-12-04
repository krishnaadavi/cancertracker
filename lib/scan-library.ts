// Scan Changes — the on-device library of pasted scan reports, and the
// comparison shape returned by /api/scan-compare.
//
// PRIVACY, deliberate: the library key is NOT in lib/state-keys.ts.
// SYNC_KEYS copies are saved to the server under a signed-in user's
// email; raw report text is more sensitive than a checklist, so the
// library lives only in this browser, and the page says so. Comparing
// sends the two texts to Muse Ember once (like the Report Decoder);
// nothing is stored server-side but the call's token counts.

export const SCAN_LIBRARY_KEY = "ct-scan-library";

export interface ScanReport {
  id: string;
  date: string; // yyyy-mm-dd — the scan date, as the family knows it
  label: string;
  text: string;
}

export interface ScanChange {
  finding: string;
  from: string;
  to: string;
}

// The most recent completed comparison, kept on-device (same privacy
// rule as the library: never synced) so the Visit Brief can carry it.
export const LAST_COMPARISON_KEY = "ct-scan-last-comparison";

export interface SavedComparison {
  olderLabel: string;
  newerLabel: string;
  comparison: ScanComparison;
  savedAt: string; // ISO timestamp of when the comparison ran
}

export interface ScanComparison {
  verdict: string;
  newFindings: string[];
  changed: ScanChange[];
  gone: string[];
  same: string[];
  caution: string;
}

// Two fictional sample reports, written for this page, so a family can
// see exactly what a comparison looks like before pasting anything
// real. Labeled as samples everywhere they appear.
export const SAMPLE_OLDER: ScanReport = {
  id: "sample-older",
  date: "2026-09-14",
  label: "Sample report — September (fictional)",
  text: `MRI BRAIN WITH AND WITHOUT CONTRAST (SAMPLE — FICTIONAL)
History: Follow-up after surgery for a right frontal tumor.
Comparison: Post-operative MRI of July 2026.

Findings: Post-operative cavity in the right frontal lobe measures 3.1 x 2.4 cm, stable. A rim of enhancement around the cavity is unchanged. A small enhancing nodule along the posterior wall of the cavity measures 8 mm, previously 8 mm. Mild vasogenic edema around the cavity, similar to before. Small amount of blood products within the cavity, expected after surgery. Ventricles are normal in size. Midline shift: none. No new areas of enhancement elsewhere in the brain.

Impression: Stable post-operative appearance. Enhancing nodule along the cavity wall unchanged at 8 mm. No new lesions.`,
};

export const SAMPLE_NEWER: ScanReport = {
  id: "sample-newer",
  date: "2026-12-07",
  label: "Sample report — December (fictional)",
  text: `MRI BRAIN WITH AND WITHOUT CONTRAST (SAMPLE — FICTIONAL)
History: Surveillance MRI, three months after the last study.
Comparison: MRI of September 2026.

Findings: Post-operative cavity in the right frontal lobe measures 3.0 x 2.3 cm, essentially stable. The enhancing nodule along the posterior wall of the cavity now measures 11 mm, previously 8 mm. Vasogenic edema around the cavity has increased since the prior study and is now described as moderate. Blood products seen previously within the cavity have resolved. Ventricles are normal in size. Midline shift: none. No new areas of enhancement elsewhere in the brain. A small focus of restricted diffusion is noted near the cavity margin, new since September.

Impression: Enhancing nodule increased from 8 mm to 11 mm with increased surrounding edema. Otherwise stable post-operative appearance. No new lesions.`,
};

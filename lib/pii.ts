// Client-side personal-details check for pasted medical text.
// Detects likely identifiers (names on labeled lines, dates of birth,
// record numbers, phones, emails, SSNs) and can strip them in the browser
// before the text is ever sent to the model. Deliberately conservative:
// it only fires on labeled fields and unmistakable patterns, so medical
// content (scan dates, doses, measurements) is left alone.

export interface PiiFinding {
  kind: string;
  label: string;
}

const LABELED: { re: RegExp; kind: string; label: string }[] = [
  { re: /^([ \t>*•-]*(?:patient name|patient|name)\s*[:#]\s*).+$/gim, kind: "name", label: "a name" },
  { re: /^([ \t>*•-]*(?:dob|date of birth|born)\s*[:#]\s*).+$/gim, kind: "dob", label: "a date of birth" },
  { re: /^([ \t>*•-]*(?:mrn|medical record(?: number| no\.?)?|accession(?: number| no\.?)?|chart(?: number)?)\s*[:#]\s*).+$/gim, kind: "record", label: "a record number" },
  { re: /^([ \t>*•-]*(?:address)\s*[:#]\s*).+$/gim, kind: "address", label: "an address" },
];

const PATTERNS: { re: RegExp; kind: string; label: string; placeholder: string }[] = [
  { re: /\b[\w.+-]+@[\w-]+\.[\w.]{2,}\b/g, kind: "email", label: "an email address", placeholder: "[email removed]" },
  { re: /\b\d{3}-\d{2}-\d{4}\b/g, kind: "ssn", label: "a social security number", placeholder: "[number removed]" },
  { re: /(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g, kind: "phone", label: "a phone number", placeholder: "[phone removed]" },
  { re: /\b(?:dob|date of birth)\s*[:\-]?\s*\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}\b/gi, kind: "dob", label: "a date of birth", placeholder: "[date of birth removed]" },
];

const PLACEHOLDER_BY_KIND: Record<string, string> = {
  name: "[name removed]",
  dob: "[date of birth removed]",
  record: "[record number removed]",
  address: "[address removed]",
};

export function detectPii(text: string): PiiFinding[] {
  const found = new Map<string, PiiFinding>();
  for (const { re, kind, label } of LABELED) {
    re.lastIndex = 0;
    if (re.test(text)) found.set(kind, { kind, label });
  }
  for (const { re, kind, label } of PATTERNS) {
    re.lastIndex = 0;
    if (re.test(text)) found.set(kind, { kind, label });
  }
  return [...found.values()];
}

export function scrubPii(text: string): string {
  let out = text;
  for (const { re, kind } of LABELED) {
    re.lastIndex = 0;
    out = out.replace(re, `$1${PLACEHOLDER_BY_KIND[kind]}`);
  }
  for (const { re, placeholder } of PATTERNS) {
    re.lastIndex = 0;
    out = out.replace(re, placeholder);
  }
  return out;
}

export function summarizePii(findings: PiiFinding[]): string {
  const labels = findings.map((f) => f.label);
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

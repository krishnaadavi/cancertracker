// Treatment protocol calendar math — pure date functions, no state.
// Counts the STANDARD patterns teams use, so a family can see where
// they are: day 18 of 42, cycle 4 of 6, fraction 11 of 30. Real
// schedules move (holidays, machine days, blood counts) — the care
// team's calendar always wins; this counts the pattern, not the person.

export type ProtocolKind = "concurrent" | "adjuvant" | "radiation";

export interface ProtocolConfig {
  kind: ProtocolKind;
  start: string; // yyyy-mm-dd — day 1
  cycles: number; // adjuvant TMZ: planned cycles (usually 6)
  fractions: number; // radiation-only: planned fractions (often 30)
}

export interface ProtocolStatus {
  phase: "before" | "active" | "done";
  headline: string;
  lines: string[];
  progress: number; // 0..1 through the whole protocol
}

export const PROTOCOL_LABELS: Record<ProtocolKind, string> = {
  concurrent: "Radiation + daily TMZ (the 6-week course)",
  adjuvant: "TMZ cycles after radiation (5 days on, 23 off)",
  radiation: "Radiation only (weekday fractions)",
};

function parse(v: string): Date | null {
  const d = new Date(`${v}T12:00:00`);
  return isNaN(d.getTime()) ? null : d;
}

export function fmtDay(v: string): string {
  const d = parse(v);
  return d
    ? d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : v;
}

function iso(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function addDays(v: string, n: number): string {
  const d = parse(v);
  if (!d) return v;
  d.setDate(d.getDate() + n);
  return iso(d);
}

function diffDays(from: string, to: string): number {
  const a = parse(from);
  const b = parse(to);
  if (!a || !b) return 0;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

function isWeekday(d: Date): boolean {
  const w = d.getDay();
  return w >= 1 && w <= 5;
}

// Weekdays from start through end, inclusive of both ends.
function weekdaysThrough(start: string, end: string): number {
  const a = parse(start);
  const b = parse(end);
  if (!a || !b || b < a) return 0;
  let n = 0;
  const d = new Date(a);
  while (d <= b) {
    if (isWeekday(d)) n++;
    d.setDate(d.getDate() + 1);
  }
  return n;
}

// The date of the n-th weekday on/after start (start counts if a weekday).
function nthWeekday(start: string, n: number): string {
  const d = parse(start);
  if (!d) return start;
  let seen = 0;
  for (;;) {
    if (isWeekday(d)) {
      seen++;
      if (seen === n) return iso(d);
    }
    d.setDate(d.getDate() + 1);
  }
}

export function protocolStatus(
  cfg: ProtocolConfig,
  todayStr: string,
): ProtocolStatus {
  const diff = diffDays(cfg.start, todayStr); // 0 on day 1

  if (cfg.kind === "concurrent") {
    const total = 42;
    const end = addDays(cfg.start, total - 1);
    if (diff < 0)
      return {
        phase: "before",
        headline: `Starts ${fmtDay(cfg.start)} — ${-diff} day${diff === -1 ? "" : "s"} to go`,
        lines: [`The 6-week course runs ${fmtDay(cfg.start)} to ${fmtDay(end)}.`],
        progress: 0,
      };
    const day = diff + 1;
    if (day > total)
      return {
        phase: "done",
        headline: "The 6-week course is complete",
        lines: [
          `Day 42 was ${fmtDay(end)}. What usually follows: a rest stretch, then an MRI, then the TMZ cycle decision — your team sets the dates.`,
        ],
        progress: 1,
      };
    const week = Math.ceil(day / 7);
    const fractions = Math.min(weekdaysThrough(cfg.start, todayStr), 30);
    return {
      phase: "active",
      headline: `Day ${day} of 42 — week ${week} of 6`,
      lines: [
        `Radiation: about fraction ${fractions} of 30 by the weekday count (Monday–Friday).`,
        "TMZ: the pill is daily through day 42, weekends included.",
        `Projected last day: ${fmtDay(end)} — holidays and machine days can move it.`,
      ],
      progress: day / total,
    };
  }

  if (cfg.kind === "adjuvant") {
    const cycles = Math.max(1, cfg.cycles || 6);
    const cycleLen = 28;
    const end = addDays(cfg.start, cycles * cycleLen - 1);
    if (diff < 0)
      return {
        phase: "before",
        headline: `Cycle 1 starts ${fmtDay(cfg.start)}`,
        lines: [
          `${cycles} cycles of 28 days are planned, ending around ${fmtDay(end)}.`,
        ],
        progress: 0,
      };
    const cycle = Math.floor(diff / cycleLen) + 1;
    if (cycle > cycles)
      return {
        phase: "done",
        headline: `All ${cycles} TMZ cycles are complete`,
        lines: [
          `The last rest day was ${fmtDay(end)}. From here the road is usually surveillance — the Between Scans stage.`,
        ],
        progress: 1,
      };
    const dayIn = (diff % cycleLen) + 1;
    const dosing = dayIn <= 5;
    const nextStart = addDays(cfg.start, cycle * cycleLen);
    return {
      phase: "active",
      headline: `Cycle ${cycle} of ${cycles} — day ${dayIn} of 28`,
      lines: [
        dosing
          ? "Dosing days: TMZ on days 1–5 of each cycle."
          : "Rest days: no TMZ. This is when blood counts recover — the team checks counts before the next cycle is cleared.",
        cycle < cycles
          ? `Next cycle starts ${fmtDay(nextStart)}, if counts allow.`
          : `Final rest day: ${fmtDay(end)}.`,
        "A low count can push a cycle by a week or lower the dose. That is the protocol working as designed, not a failure.",
      ],
      progress: (diff + 1) / (cycles * cycleLen),
    };
  }

  // radiation only
  const total = Math.max(1, cfg.fractions || 30);
  const endDate = nthWeekday(cfg.start, total);
  if (diff < 0)
    return {
      phase: "before",
      headline: `Starts ${fmtDay(cfg.start)}`,
      lines: [
        `${total} weekday fractions, projected to finish ${fmtDay(endDate)}.`,
      ],
      progress: 0,
    };
  const delivered = Math.min(weekdaysThrough(cfg.start, todayStr), total);
  if (delivered >= total)
    return {
      phase: "done",
      headline: `All ${total} fractions delivered`,
      lines: [
        `The last fraction lands on ${fmtDay(endDate)} by the weekday count. Fatigue often peaks a week or two after the final session — that is expected, and it fades.`,
      ],
      progress: 1,
    };
  return {
    phase: "active",
    headline: `Fraction ${delivered} of ${total}`,
    lines: [
      "Fractions land on weekdays; weekends are recovery days.",
      `Projected last fraction: ${fmtDay(endDate)} — a holiday or machine day moves it by that day.`,
    ],
    progress: delivered / total,
  };
}

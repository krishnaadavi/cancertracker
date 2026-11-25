import { NextResponse } from "next/server";
import { ensureTables, getDb } from "@/lib/db";

// Admin Ember trace. Password is checked server-side against ADMIN_PASSWORD.
// Prompt text is stored in the database (the server-side log) but is NEVER
// included here or in exports — prompts contain words visitors pasted from
// their own medical reports.

const CAP_USD = 10;

export async function POST(req: Request) {
  const { password, format } = await req.json().catch(() => ({}));
  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: "Admin is not configured (ADMIN_PASSWORD is not set)." },
      { status: 503 }
    );
  }
  if (String(password ?? "") !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }
  if (!(await ensureTables())) {
    return NextResponse.json({
      configured: false,
      calls: [],
      totals: { calls: 0, promptTokens: 0, completionTokens: 0, totalTokens: 0, costUsd: 0 },
      capUsd: CAP_USD,
    });
  }
  const db = getDb();
  if (!db) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  const rows = await db`
    SELECT id, created_at, feature, model, prompt_tokens, completion_tokens,
           total_tokens, cost_usd
    FROM ember_calls
    ORDER BY created_at ASC`;
  const calls = rows.map((r: any) => ({
    id: r.id,
    timestamp: r.created_at,
    feature: r.feature,
    model: r.model,
    promptTokens: Number(r.prompt_tokens),
    completionTokens: Number(r.completion_tokens),
    totalTokens: Number(r.total_tokens),
    costUsd: Number(r.cost_usd),
  }));
  const totals = calls.reduce(
    (acc: any, c: any) => ({
      calls: acc.calls + 1,
      promptTokens: acc.promptTokens + c.promptTokens,
      completionTokens: acc.completionTokens + c.completionTokens,
      totalTokens: acc.totalTokens + c.totalTokens,
      costUsd: acc.costUsd + c.costUsd,
    }),
    { calls: 0, promptTokens: 0, completionTokens: 0, totalTokens: 0, costUsd: 0 }
  );

  if (format === "csv") {
    const header =
      "timestamp,feature,model,prompt_tokens,completion_tokens,total_tokens,estimated_cost_usd";
    const lines = calls.map((c: any) =>
      [
        new Date(c.timestamp).toISOString(),
        c.feature,
        c.model,
        c.promptTokens,
        c.completionTokens,
        c.totalTokens,
        c.costUsd.toFixed(6),
      ].join(",")
    );
    return new NextResponse([header, ...lines].join("\n"), {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="ember-trace.csv"',
      },
    });
  }
  if (format === "json") {
    return new NextResponse(
      JSON.stringify({ capUsd: CAP_USD, totals, calls }, null, 2),
      {
        headers: {
          "Content-Type": "application/json",
          "Content-Disposition": 'attachment; filename="ember-trace.json"',
        },
      }
    );
  }
  return NextResponse.json({ configured: true, calls, totals, capUsd: CAP_USD });
}

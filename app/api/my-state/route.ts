import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { ensureTables, getDb } from "@/lib/db";
import { SYNC_KEYS } from "@/lib/state-keys";

// The signed-in sync store. One row per user: a JSON snapshot of the
// local-first keys listed in lib/state-keys.ts — nothing else is accepted,
// and nothing is readable without that user's own session.
const MAX_BYTES = 512_000;

async function requireEmail() {
  const session = await auth();
  return session?.user?.email ?? null;
}

export async function GET() {
  const email = await requireEmail();
  if (!email)
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  await ensureTables();
  const db = getDb();
  if (!db)
    return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
  const rows = await db`SELECT state FROM user_state WHERE user_email = ${email}`;
  return NextResponse.json({ state: rows[0]?.state ?? null });
}

export async function PUT(req: Request) {
  const email = await requireEmail();
  if (!email)
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const incoming = body?.state;
  if (!incoming || typeof incoming !== "object")
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  const clean: Record<string, unknown> = {};
  for (const k of SYNC_KEYS) {
    if (k in incoming) clean[k] = incoming[k];
  }
  if (JSON.stringify(clean).length > MAX_BYTES)
    return NextResponse.json({ error: "State too large" }, { status: 413 });
  await ensureTables();
  const db = getDb();
  if (!db)
    return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
  await db`
    INSERT INTO user_state (user_email, state, updated_at)
    VALUES (${email}, ${JSON.stringify(clean)}::jsonb, now())
    ON CONFLICT (user_email)
    DO UPDATE SET state = EXCLUDED.state, updated_at = now()`;
  return NextResponse.json({ ok: true });
}

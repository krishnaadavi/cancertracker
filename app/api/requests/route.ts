import { NextResponse } from "next/server";
import { ensureTables, getDb, newId } from "@/lib/db";

// Connection requests. Sending a request requires the sender's own profile
// owner token (issued when their profile was created), so requests can only
// come from real profile owners. Reading the requests addressed to a profile
// also requires that profile's owner token.

async function profileByToken(db: any, profileId: string, token: string) {
  const rows = await db`
    SELECT id, display_name, contact FROM peer_profiles
    WHERE id = ${profileId} AND owner_token = ${token} LIMIT 1`;
  return rows[0] ?? null;
}

export async function GET(req: Request) {
  if (!(await ensureTables())) {
    return NextResponse.json({ configured: false, requests: [] });
  }
  const db = getDb();
  if (!db) return NextResponse.json({ configured: false, requests: [] });
  const { searchParams } = new URL(req.url);
  const profileId = searchParams.get("profileId") ?? "";
  const token = searchParams.get("ownerToken") ?? "";
  const me = await profileByToken(db, profileId, token);
  if (!me) {
    return NextResponse.json(
      { error: "That profile ID and owner token do not match." },
      { status: 403 }
    );
  }
  const rows = await db`
    SELECT id, from_name, message, contact, created_at
    FROM connection_requests
    WHERE to_profile_id = ${profileId}
    ORDER BY created_at DESC`;
  return NextResponse.json({ configured: true, requests: rows });
}

export async function POST(req: Request) {
  if (!(await ensureTables())) {
    return NextResponse.json(
      { error: "Connect is not configured yet (no database)." },
      { status: 503 }
    );
  }
  const db = getDb();
  if (!db)
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const toProfileId = String(body.toProfileId ?? "");
  const fromProfileId = String(body.fromProfileId ?? "");
  const ownerToken = String(body.ownerToken ?? "");
  const sender = await profileByToken(db, fromProfileId, ownerToken);
  if (!sender) {
    return NextResponse.json(
      {
        error:
          "To send a connection request, first create your own profile — the owner token from your profile is required.",
      },
      { status: 403 }
    );
  }
  const target = await db`
    SELECT id FROM peer_profiles WHERE id = ${toProfileId} LIMIT 1`;
  if (!target[0]) {
    return NextResponse.json({ error: "That profile no longer exists." }, { status: 404 });
  }
  const id = newId("req");
  await db`
    INSERT INTO connection_requests
      (id, to_profile_id, from_profile_id, from_name, message, contact)
    VALUES
      (${id}, ${toProfileId}, ${fromProfileId}, ${sender.display_name},
       ${String(body.message ?? "")}, ${sender.contact})`;
  return NextResponse.json({ id });
}

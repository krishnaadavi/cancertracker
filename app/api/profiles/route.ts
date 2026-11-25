import { NextResponse } from "next/server";
import { ensureTables, getDb, newId, newToken } from "@/lib/db";

// Profiles for Connect. Contact details are stored for the owner's own
// requests view but are NEVER included in list responses.

export async function GET(req: Request) {
  if (!(await ensureTables())) {
    return NextResponse.json({ configured: false, profiles: [] });
  }
  const db = getDb();
  if (!db) return NextResponse.json({ configured: false, profiles: [] });
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const grade = searchParams.get("grade");
  const role = searchParams.get("role");
  const rows = await db`
    SELECT id, display_name, role, tumor_type, grade, stage_note, open_to,
           about, is_example, created_at
    FROM peer_profiles
    ORDER BY created_at DESC
    LIMIT 100`;
  const profiles = rows.filter(
    (r: any) =>
      (!type || r.tumor_type === type) &&
      (!grade || r.grade === grade) &&
      (!role || r.role === role)
  );
  return NextResponse.json({ configured: true, profiles });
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
  const displayName = String(body.displayName ?? "").trim();
  const role = String(body.role ?? "").trim();
  const tumorType = String(body.tumorType ?? "").trim();
  if (!displayName || !role || !tumorType) {
    return NextResponse.json(
      { error: "A display name, role, and brain tumor type are required." },
      { status: 400 }
    );
  }
  const id = newId("prof");
  const ownerToken = newToken();
  await db`
    INSERT INTO peer_profiles
      (id, display_name, role, tumor_type, grade, stage_note, open_to, about, contact, is_example, owner_token)
    VALUES
      (${id}, ${displayName}, ${role}, ${tumorType},
       ${String(body.grade ?? "")}, ${String(body.stageNote ?? "")},
       ${String(body.openTo ?? "both")}, ${String(body.about ?? "")},
       ${String(body.contact ?? "")}, false, ${ownerToken})`;
  return NextResponse.json({ id, ownerToken });
}

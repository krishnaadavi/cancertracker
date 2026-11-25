import { NextResponse } from "next/server";
import { ensureTables, getDb, newId } from "@/lib/db";
import { COMMUNITY_CATEGORIES } from "@/lib/community";

// Story / community submissions from the Community hub. Everything lands
// with status 'pending_review' — nothing submitted here is published
// automatically, and there is intentionally no GET list endpoint in v1.

export async function POST(req: Request) {
  if (!(await ensureTables())) {
    return NextResponse.json(
      { error: "Submissions are not configured yet (no database connected)." },
      { status: 503 }
    );
  }
  const db = getDb();
  if (!db)
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const name = String(body.name ?? "").trim().slice(0, 120);
  const contact = String(body.contact ?? "").trim().slice(0, 200);
  const category = String(body.category ?? "").trim();
  const title = String(body.title ?? "").trim().slice(0, 200);
  const story = String(body.story ?? "").trim().slice(0, 8000);
  const consent = body.consent === true;
  if (!name || !title || !story) {
    return NextResponse.json(
      { error: "Your name, a title, and your story or question are required." },
      { status: 400 }
    );
  }
  if (!(COMMUNITY_CATEGORIES as readonly string[]).includes(category)) {
    return NextResponse.json(
      { error: "Please choose one of the community categories." },
      { status: 400 }
    );
  }
  if (!consent) {
    return NextResponse.json(
      {
        error:
          "Please confirm you understand submissions are reviewed before anything is published.",
      },
      { status: 400 }
    );
  }
  const id = newId("csub");
  await db`
    INSERT INTO community_submissions
      (id, name, contact, category, title, story, consent, status)
    VALUES
      (${id}, ${name}, ${contact}, ${category}, ${title}, ${story}, ${consent}, 'pending_review')`;
  return NextResponse.json({ id, status: "pending_review" });
}

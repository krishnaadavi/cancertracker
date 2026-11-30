import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let sql: NeonQueryFunction<false, false> | null = null;
let initialized = false;

export function dbConfigured(): boolean {
  return !!process.env.DATABASE_URL;
}

export function getDb(): NeonQueryFunction<false, false> | null {
  if (!process.env.DATABASE_URL) return null;
  if (!sql) sql = neon(process.env.DATABASE_URL);
  return sql;
}

export async function ensureTables(): Promise<boolean> {
  const db = getDb();
  if (!db) return false;
  if (initialized) return true;
  await db`
    CREATE TABLE IF NOT EXISTS peer_profiles (
      id TEXT PRIMARY KEY,
      display_name TEXT NOT NULL,
      role TEXT NOT NULL,
      tumor_type TEXT NOT NULL,
      grade TEXT NOT NULL DEFAULT '',
      stage_note TEXT NOT NULL DEFAULT '',
      open_to TEXT NOT NULL DEFAULT 'both',
      about TEXT NOT NULL DEFAULT '',
      contact TEXT NOT NULL DEFAULT '',
      is_example BOOLEAN NOT NULL DEFAULT false,
      owner_token TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
  await db`
    CREATE TABLE IF NOT EXISTS connection_requests (
      id TEXT PRIMARY KEY,
      to_profile_id TEXT NOT NULL,
      from_profile_id TEXT NOT NULL,
      from_name TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      contact TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
  await db`
    CREATE TABLE IF NOT EXISTS ember_calls (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      feature TEXT NOT NULL,
      model TEXT NOT NULL,
      prompt TEXT NOT NULL DEFAULT '',
      prompt_tokens INTEGER NOT NULL DEFAULT 0,
      completion_tokens INTEGER NOT NULL DEFAULT 0,
      total_tokens INTEGER NOT NULL DEFAULT 0,
      cost_usd NUMERIC(12, 6) NOT NULL DEFAULT 0
    )`;
  await db`
    CREATE TABLE IF NOT EXISTS community_submissions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      contact TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      story TEXT NOT NULL,
      consent BOOLEAN NOT NULL DEFAULT false,
      status TEXT NOT NULL DEFAULT 'pending_review',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
  await db`
    CREATE TABLE IF NOT EXISTS user_state (
      user_email TEXT PRIMARY KEY,
      state JSONB NOT NULL DEFAULT '{}'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
  initialized = true;
  return true;
}

export function newId(prefix: string): string {
  return (
    prefix +
    "_" +
    Math.random().toString(36).slice(2, 10) +
    Date.now().toString(36)
  );
}

export function newToken(): string {
  return (
    Math.random().toString(36).slice(2) +
    Math.random().toString(36).slice(2) +
    Date.now().toString(36)
  );
}

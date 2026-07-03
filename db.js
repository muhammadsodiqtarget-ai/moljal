import { neon } from '@neondatabase/serverless';

let memory = {};
let ready = false;

function sql() {
  if (!process.env.DATABASE_URL) return null;
  return neon(process.env.DATABASE_URL);
}

async function ensure(s) {
  if (ready) return;
  await s`CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value JSONB, updated_at TIMESTAMPTZ DEFAULT now())`;
  ready = true;
}

export async function kvGet(key) {
  const s = sql();
  if (!s) return memory[key] ?? null;
  await ensure(s);
  const rows = await s`SELECT value FROM kv WHERE key = ${key}`;
  return rows.length ? rows[0].value : null;
}

export async function kvSet(key, value) {
  const s = sql();
  if (!s) { memory[key] = value; return { persistent: false }; }
  await ensure(s);
  await s`INSERT INTO kv (key, value, updated_at) VALUES (${key}, ${JSON.stringify(value)}::jsonb, now())
          ON CONFLICT (key) DO UPDATE SET value = ${JSON.stringify(value)}::jsonb, updated_at = now()`;
  return { persistent: true };
}

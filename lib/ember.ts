import { ensureTables, getDb } from "./db";

export const EMBER_MODEL = "muse-ember-1.0";
const RELAY_URL = "https://cancertracker-relay.vercel.app/api/ember";
// Muse Ember published rates: $0.10 / M input tokens, $0.50 / M output tokens.
const INPUT_RATE = 0.1 / 1_000_000;
const OUTPUT_RATE = 0.5 / 1_000_000;

export function emberConfigured(): boolean {
  return !!process.env.RELAY_SECRET;
}

interface EmberResult {
  text: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

/**
 * Call Muse Ember through the relay and log the call to the trace.
 * Returns null when Ember is not configured or the call fails.
 */
export async function callEmber(
  feature: string,
  system: string,
  user: string,
  maxTokens = 8000
): Promise<EmberResult | null> {
  const secret = process.env.RELAY_SECRET;
  if (!secret) return null;
  const fullPrompt = system + "\n\n---\n\n" + user;
  try {
    const res = await fetch(RELAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-relay-secret": secret,
      },
      body: JSON.stringify({
        model: EMBER_MODEL,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        temperature: 0.3,
        max_tokens: maxTokens,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text: string =
      data?.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return null;
    const usage = data?.usage ?? {};
    const promptTokens = usage.prompt_tokens ?? 0;
    const completionTokens = usage.completion_tokens ?? 0;
    const totalTokens =
      usage.total_tokens ?? promptTokens + completionTokens;
    const cost =
      promptTokens * INPUT_RATE + completionTokens * OUTPUT_RATE;
    // Log to the trace. The full prompt is stored in the database only —
    // it is never returned by the admin trace view or exports.
    try {
      if (await ensureTables()) {
        const db = getDb();
        if (db) {
          await db`
            INSERT INTO ember_calls
              (feature, model, prompt, prompt_tokens, completion_tokens, total_tokens, cost_usd)
            VALUES
              (${feature}, ${EMBER_MODEL}, ${fullPrompt}, ${promptTokens},
               ${completionTokens}, ${totalTokens}, ${cost})`;
        }
      }
    } catch {
      // Trace logging must never break the feature itself.
    }
    return { text, promptTokens, completionTokens, totalTokens };
  } catch {
    return null;
  }
}

export const PLAIN_STYLE_SYSTEM =
  "You explain brain-cancer medical language in plain, calm words for a patient or family member with no medical training. Short sentences. No jargon without explaining it. You explain information only: never give medical advice, never recommend or discourage a treatment, never estimate prognosis. If something depends on the person's own situation, say their care team is the right source for that part.";

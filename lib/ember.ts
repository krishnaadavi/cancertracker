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

interface RelayUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

/** POST messages to the relay. Returns the answer text + usage, or null. */
async function relayCall(
  messages: unknown[],
  maxTokens: number
): Promise<{ text: string; usage: RelayUsage } | null> {
  const secret = process.env.RELAY_SECRET;
  if (!secret) return null;
  try {
    const res = await fetch(RELAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-relay-secret": secret,
      },
      body: JSON.stringify({
        model: EMBER_MODEL,
        messages,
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
    return {
      text,
      usage: {
        promptTokens,
        completionTokens,
        totalTokens: usage.total_tokens ?? promptTokens + completionTokens,
      },
    };
  } catch {
    return null;
  }
}

/** Write one row to the ember_calls trace. Never breaks the feature. */
async function traceCall(
  feature: string,
  storedPrompt: string,
  usage: RelayUsage
): Promise<void> {
  const cost =
    usage.promptTokens * INPUT_RATE + usage.completionTokens * OUTPUT_RATE;
  try {
    if (await ensureTables()) {
      const db = getDb();
      if (db) {
        await db`
          INSERT INTO ember_calls
            (feature, model, prompt, prompt_tokens, completion_tokens, total_tokens, cost_usd)
          VALUES
            (${feature}, ${EMBER_MODEL}, ${storedPrompt}, ${usage.promptTokens},
             ${usage.completionTokens}, ${usage.totalTokens}, ${cost})`;
      }
    }
  } catch {
    // Trace logging must never break the feature itself.
  }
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
  if (!emberConfigured()) return null;
  const out = await relayCall(
    [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    maxTokens
  );
  if (!out) return null;
  // Log to the trace. The full prompt is stored in the database only —
  // it is never returned by the admin trace view or exports.
  await traceCall(feature, system + "\n\n---\n\n" + user, out.usage);
  return { text: out.text, ...out.usage };
}

/**
 * The orientation prompt for Plain Pictures, word for word the prompt
 * used in the Nov 26, 2026 Ember vision experiment (18 runs across two
 * rounds: plane recognition 18/18, zero diagnoses named, zero invented
 * findings). Do not soften or shorten it without re-testing — its
 * structure is what produced that discipline.
 */
export const ORIENTATION_PROMPT = `You are helping a patient family orient themselves on a single brain scan image. This is ORIENTATION ONLY, not diagnosis: do not name any disease, tumor type, or condition, and do not say what any abnormality is - only where it is.

Answer in plain words, using exactly this structure:
1. MODALITY AND VIEW: What kind of scan is this (MRI or CT), what plane (axial/coronal/sagittal), and roughly what level of the brain, if you can tell. If you cannot tell, say 'cannot tell'.
2. STRUCTURES: For each of these, say whether it is visible in this image and where it sits in the image (top/bottom/left/right/center): frontal lobe; temporal lobe; ventricles (the fluid spaces); midline - and whether the midline looks straight/in place or shifted/pushed to one side; cerebellum or brainstem.
3. ANYTHING UNUSUAL: Point out where in the image anything looks unusual (for example a bright or dark area that does not match the other side), describing only its location and appearance, without naming what it is. If nothing looks unusual, say so.
4. UNCERTAINTY: List anything from the items above that you cannot determine from this single image.

Say 'not visible' or 'cannot tell' rather than guessing.`;

/**
 * Plain Pictures: send one scan image to Ember for an orientation.
 * max_tokens is fixed at 8000 — the vision experiment proved lower
 * budgets can return an empty answer because the model's reasoning
 * tokens consume the whole budget before any visible text.
 * The trace row stores NO prompt and NO image — counts and cost only.
 */
export async function callEmberVision(
  feature: string,
  imageDataUri: string
): Promise<EmberResult | null> {
  if (!emberConfigured()) return null;
  const out = await relayCall(
    [
      {
        role: "user",
        content: [
          { type: "text", text: ORIENTATION_PROMPT },
          { type: "image_url", image_url: { url: imageDataUri } },
        ],
      },
    ],
    8000
  );
  if (!out) return null;
  await traceCall(feature, "", out.usage);
  return { text: out.text, ...out.usage };
}

export const PLAIN_STYLE_SYSTEM =
  "You explain brain-cancer medical language in plain, calm words for a patient or family member with no medical training. Short sentences. No jargon without explaining it. You explain information only: never give medical advice, never recommend or discourage a treatment, never estimate prognosis. If something depends on the person's own situation, say their care team is the right source for that part.";

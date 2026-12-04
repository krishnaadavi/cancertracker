// The local-first state keys that may sync to a signed-in user's account.
// Everything in this list already lives in the visitor's browser
// (localStorage) whether or not they ever sign in. Signing in adds exactly
// one thing: a copy of these keys, saved under their email, so the same
// road appears on their other devices. Nothing else is collected.
export const SYNC_KEYS = [
  "ct-prefs",
  "ct-comfort",
  "ct-my-profile",
  "ct-my-questions",
  "ct-favorites",
  "ct-journey-path",
  "ct-journey-checkpoints",
  "ct-start-records",
  "ct-start-questions",
  "ct-tracker-seizures",
  "ct-tracker-protocol",
  "ct-tracker-meds",
  "ct-tracker-taper",
  "ct-tracker-symptoms",
  "ct-visit-log",
] as const;

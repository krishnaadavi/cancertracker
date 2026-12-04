// Download / restore everything this device remembers for the site.
// All product state lives in localStorage under "ct-" keys. The export is
// a single JSON file the visitor keeps; the import writes those keys back.
// Values are stored as their raw localStorage strings.

const SKIP_KEYS = new Set(["ct-sync-reloaded"]);

export interface BackupFile {
  app: "brain-cancer-navigator";
  version: 1;
  exportedAt: string;
  data: Record<string, string>;
}

export function collectBackup(): BackupFile {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith("ct-") || SKIP_KEYS.has(key)) continue;
    const value = localStorage.getItem(key);
    if (value !== null) data[key] = value;
  }
  return {
    app: "brain-cancer-navigator",
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function downloadBackup() {
  const backup = collectBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `brain-cancer-navigator-backup-${backup.exportedAt.slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  return Object.keys(backup.data).length;
}

export async function importBackup(file: File): Promise<number> {
  const parsed = JSON.parse(await file.text()) as Partial<BackupFile>;
  if (
    parsed.app !== "brain-cancer-navigator" ||
    typeof parsed.data !== "object" ||
    parsed.data === null
  ) {
    throw new Error("That file is not a Brain Cancer Navigator backup.");
  }
  let count = 0;
  for (const [key, value] of Object.entries(parsed.data)) {
    if (!key.startsWith("ct-") || SKIP_KEYS.has(key)) continue;
    if (typeof value !== "string") continue;
    localStorage.setItem(key, value);
    count++;
  }
  return count;
}

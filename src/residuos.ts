// residuos.ts — Waste Guardian core: hazardous/flammable/biological
// severity per waste store, dominant risk and prevention plan.

export interface WasteItem {
  name: string;
  hazardous: number;   // 0..10
  flammable: number;   // 0..10
  biological: number;  // 0..10
  volumeKg: number;
  storageDays: number;
  contained: boolean;
}

export interface Assessment extends WasteItem {
  severity: number;
  level: "low" | "moderate" | "high" | "critical";
  dominant: "hazardous" | "flammable" | "biological";
  actions: string[];
}

export interface Summary {
  ranking: Assessment[];
  count: number;
  meanSeverity: number;
  criticalCount: number;
  worst: string;
}

export class WasteError extends Error {}

export function levelFor(severity: number): Assessment["level"] {
  if (severity >= 7.5) return "critical";
  if (severity >= 5.5) return "high";
  if (severity >= 3) return "moderate";
  return "low";
}

const ACTIONS: Record<Assessment["dominant"], string[]> = {
  hazardous: ["isolate", "licensed"],
  flammable: ["no_ignition", "extinguisher"],
  biological: ["seal", "cold_chain"],
};

function validate(raw: unknown): WasteItem[] {
  const items = Array.isArray(raw)
    ? raw
    : (raw as { items?: unknown })?.items;
  if (!Array.isArray(items) || items.length === 0)
    throw new WasteError("expected {\"items\":[...]} with at least one item");
  return items.map((it, i) => {
    const o = it as Record<string, unknown>;
    const num = (k: string): number => {
      const v = o[k];
      if (typeof v !== "number" || !Number.isFinite(v))
        throw new WasteError(`item ${i}: ${k} must be a number`);
      return v;
    };
    const item: WasteItem = {
      name: String(o.name ?? ""),
      hazardous: num("hazardous"),
      flammable: num("flammable"),
      biological: num("biological"),
      volumeKg: num("volumeKg"),
      storageDays: num("storageDays"),
      contained: o.contained === true,
    };
    if (!item.name.trim()) throw new WasteError(`item ${i}: name is empty`);
    for (const k of ["hazardous", "flammable", "biological"] as const)
      if (item[k] < 0 || item[k] > 10)
        throw new WasteError(`item ${i}: ${k} must be 0..10`);
    if (item.volumeKg <= 0 || item.storageDays < 0)
      throw new WasteError(`item ${i}: volumeKg/storageDays out of range`);
    return item;
  });
}

export function assess(raw: unknown): Summary {
  const items = validate(raw);
  const ranking: Assessment[] = items.map((it) => {
    let severity = 0.4 * it.hazardous + 0.3 * it.flammable + 0.3 * it.biological;
    if (!it.contained) severity += 1.0;
    if (it.storageDays > 30) severity += 0.6;
    if (it.volumeKg > 500) severity += 0.4;
    severity = Math.min(10, Math.round(severity * 100) / 100);
    const dominant = (["hazardous", "flammable", "biological"] as const)
      .reduce((a, b) => (it[b] > it[a] ? b : a));
    const actions = [...ACTIONS[dominant]];
    if (!it.contained) actions.unshift("contain");
    if (it.storageDays > 30) actions.push("remove_old");
    if (actions.length < 3) actions.push("inspect");
    return { ...it, severity, level: levelFor(severity), dominant, actions };
  }).sort((a, b) => b.severity - a.severity || a.name.localeCompare(b.name));
  const mean = ranking.reduce((s, r) => s + r.severity, 0) / ranking.length;
  return {
    ranking,
    count: ranking.length,
    meanSeverity: Math.round(mean * 100) / 100,
    criticalCount: ranking.filter((r) => r.level === "high" || r.level === "critical").length,
    worst: ranking[0].name,
  };
}

export function demoItems(): WasteItem[] {
  return [
    { name: "Battery cage", hazardous: 9, flammable: 4, biological: 1, volumeKg: 320, storageDays: 45, contained: false },
    { name: "Solvent drums", hazardous: 8, flammable: 9, biological: 0, volumeKg: 640, storageDays: 20, contained: true },
    { name: "Medical waste", hazardous: 6, flammable: 2, biological: 9, volumeKg: 85, storageDays: 6, contained: true },
    { name: "Paint store", hazardous: 7, flammable: 6, biological: 1, volumeKg: 210, storageDays: 38, contained: true },
    { name: "Used oil tank", hazardous: 6, flammable: 7, biological: 2, volumeKg: 900, storageDays: 12, contained: false },
  ];
}

export function demoSummary(): Summary {
  return assess({ items: demoItems() });
}

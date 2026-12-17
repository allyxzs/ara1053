// grafico.ts — deterministic SVG: severity bars per demo store.
import { demoSummary } from "./residuos.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function chartSvg(): string {
  const s = demoSummary();
  const color = (lvl: string) =>
    lvl === "critical" ? "#ff5a5a" : lvl === "high" ? "#fb923c" : lvl === "moderate" ? "#facc15" : "#4ade80";
  const rows = s.ranking.map((r, i) => {
    const y = 86 + i * 66;
    const w = (r.severity / 10) * 470;
    return [
      `<text x="40" y="${y + 23}" font-family="monospace" font-size="16" fill="#f3caca">${esc(r.name)}</text>`,
      `<rect x="250" y="${y}" width="${w.toFixed(1)}" height="36" rx="10" fill="${color(r.level)}"/>`,
      `<text x="${(262 + w).toFixed(1)}" y="${y + 23}" font-family="monospace" font-size="16" font-weight="700" fill="#ffffff">${r.severity.toFixed(2)} ${r.level}</text>`,
    ].join("\n");
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 460" role="img" aria-label="Severity per waste store">
<rect width="880" height="460" fill="#170606"/>
<text x="40" y="46" font-family="monospace" font-size="24" font-weight="700" fill="#fff1f1">ARA 1053 — Severity per waste store (0-10)</text>
${rows}
</svg>
`;
}

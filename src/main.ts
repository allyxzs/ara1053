// main.ts — CLI of ARA 1053 Waste Guardian (Guardião de Resíduos).
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { assess, demoSummary, WasteError, type Summary } from "./residuos.ts";
import { chartSvg } from "./grafico.ts";
import { serve, PORT, VERSION } from "./servidor.ts";

function show(s: Summary, lang: string): void {
  const titles: Record<string, string> = {
    en: "ARA 1053 — Waste Guardian (demo, 2026-12-17)",
    pt: "ARA 1053 — Guardião de Resíduos (demo, 2026-12-17)",
    es: "ARA 1053 — Guardián de Residuos (demo, 2026-12-17)",
  };
  console.log(titles[lang] ?? titles.en);
  for (const r of s.ranking) {
    console.log(
      `- ${r.name.padEnd(16)} severity ${r.severity.toFixed(2)} ${r.level.padEnd(8)} ` +
      `hazardous ${r.hazardous.toFixed(1)} flammable ${r.flammable.toFixed(1)} biological ${r.biological.toFixed(1)} -> ${r.actions.join(", ")}`,
    );
  }
  console.log(`${s.count} stores · mean severity ${s.meanSeverity.toFixed(2)} · ${s.criticalCount} high/critical · worst ${s.worst}`);
}

export function main(argv: string[]): number {
  const langIdx = argv.indexOf("--lang");
  const lang = langIdx >= 0 ? argv[langIdx + 1] : "en";
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log(`ara1053 ${VERSION}`);
    } else if (cmd === undefined || cmd === "demo") {
      show(demoSummary(), lang);
    } else if (cmd === "assess" || cmd === "avaliar") {
      const file = rest.find((x) => !x.startsWith("--"));
      if (!file) throw new WasteError("usage: ara1053 assess exemplo/itens.json");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new WasteError(`could not read JSON from ${file}: ${(e as Error).message}`); }
      show(assess(parsed), lang);
    } else if (cmd === "grafico") {
      const file = rest.find((x) => !x.startsWith("--"));
      if (file) { writeFileSync(file, chartSvg()); console.log(`wrote ${file}`); }
      else process.stdout.write(chartSvg());
    } else if (cmd === "serve") {
      serve(PORT);
    } else {
      console.error("commands: demo | assess <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}

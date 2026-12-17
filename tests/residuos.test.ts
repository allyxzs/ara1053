import { test } from "node:test";
import assert from "node:assert/strict";
import { assess, demoSummary, levelFor, WasteError } from "../src/residuos.ts";
import { chartSvg } from "../src/grafico.ts";

test("severity weights and modifiers", () => {
  const s = assess({ items: [
    { name: "A", hazardous: 10, flammable: 0, biological: 0, volumeKg: 10, storageDays: 1, contained: true },
    { name: "B", hazardous: 10, flammable: 0, biological: 0, volumeKg: 10, storageDays: 1, contained: false },
  ]});
  const a = s.ranking.find((r) => r.name === "A")!;
  const b = s.ranking.find((r) => r.name === "B")!;
  assert.equal(a.severity, 4);
  assert.equal(b.severity, 5);
  assert.equal(b.actions[0], "contain");
});

test("dominant risk drives the plan", () => {
  const s = assess({ items: [
    { name: "F", hazardous: 1, flammable: 9, biological: 0, volumeKg: 10, storageDays: 1, contained: true },
    { name: "Bio", hazardous: 1, flammable: 0, biological: 9, volumeKg: 10, storageDays: 1, contained: true },
  ]});
  assert.equal(s.ranking.find((r) => r.name === "F")!.dominant, "flammable");
  assert.ok(s.ranking.find((r) => r.name === "F")!.actions.includes("no_ignition"));
  assert.ok(s.ranking.find((r) => r.name === "Bio")!.actions.includes("seal"));
});

test("levels", () => {
  assert.equal(levelFor(8), "critical");
  assert.equal(levelFor(6), "high");
  assert.equal(levelFor(4), "moderate");
  assert.equal(levelFor(1), "low");
});

test("demo is deterministic and ranked", () => {
  const a = demoSummary(), b = demoSummary();
  assert.deepEqual(a, b);
  assert.equal(a.count, 5);
  for (let i = 1; i < a.ranking.length; i++)
    assert.ok(a.ranking[i].severity <= a.ranking[i - 1].severity);
  assert.equal(a.worst, a.ranking[0].name);
});

test("rejects invalid input", () => {
  assert.throws(() => assess({ items: [] }), WasteError);
  assert.throws(() => assess({ items: [{ name: "X", hazardous: 11, flammable: 0, biological: 0, volumeKg: 1, storageDays: 0, contained: true }] }), WasteError);
  assert.throws(() => assess({ items: [{ name: "", hazardous: 1, flammable: 0, biological: 0, volumeKg: 1, storageDays: 0, contained: true }] }), WasteError);
  assert.throws(() => assess(null), WasteError);
});

test("chart is deterministic svg", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().startsWith("<svg") && chartSvg().includes("ARA 1053"));
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function keysOf(block: string): string[] {
  return [...block.matchAll(/"([a-z_]+)":/g)].map((m) => m[1]).sort();
}

test("page is trilingual with same keys, EN default, saved preference", () => {
  assert.ok(PAGE.includes('localStorage.getItem("ara1053-lang")'));
  assert.ok(PAGE.includes('||"en"'));
  for (const l of ["en", "pt", "es"]) assert.ok(PAGE.includes(`data-lang="${l}"`));
  const en = PAGE.split('"en":{')[1].split('"pt":{')[0];
  const pt = PAGE.split('"pt":{')[1].split('"es":{')[0];
  const es = PAGE.split('"es":{')[1].split("};")[0];
  assert.ok(keysOf(en).length > 25);
  assert.deepEqual(keysOf(en), keysOf(pt));
  assert.deepEqual(keysOf(en), keysOf(es));
});

test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md"), f);
    assert.ok(txt.includes("assets/demo.gif"), f);
  }
});

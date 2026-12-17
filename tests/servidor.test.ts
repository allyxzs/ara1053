import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { createAppServer } from "../src/servidor.ts";

let server: Server;
let base = "";

before(async () => {
  server = createAppServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  base = `http://127.0.0.1:${addr.port}`;
});
after(() => server.close());

test("health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1053", porta: 10530 });
});

test("demo and page", async () => {
  const d = await (await fetch(`${base}/api/demo`)).json() as { count: number };
  assert.equal(d.count, 5);
  const page = await (await fetch(`${base}/`)).text();
  assert.ok(page.includes("Waste Guardian") && page.includes('data-lang="es"'));
});

test("assess POST and error", async () => {
  const ok = await fetch(`${base}/api/assess`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ items: [{ name: "X", hazardous: 9, flammable: 9, biological: 9, volumeKg: 10, storageDays: 1, contained: true }] }),
  });
  assert.equal(ok.status, 200);
  const bad = await fetch(`${base}/api/assess`, { method: "POST", body: "{}" });
  assert.equal(bad.status, 400);
});

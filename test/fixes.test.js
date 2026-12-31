const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { chromium } = require("playwright-core");
const URL = "http://127.0.0.1:3111";
let server, browser;
before(async () => {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3111"], { stdio: "ignore" });
  for (let i = 0; i < 60; i++) { try { if ((await fetch(URL)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
  // Set CHROMIUM_PATH to use a browser that is already installed.
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: "chrome" });
});
after(async () => { await browser?.close(); server?.kill(); });
async function hydrationErrors(path) {
  const page = await browser.newPage(); const errors = [];
  page.on("pageerror", (e) => errors.push(e.message)); page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(URL + path); await page.waitForTimeout(700); const text = await page.textContent("#clock"); await page.close();
  return { errors: errors.filter((e) => /hydrat|#418|#423|#425/i.test(e)), text };
}
test("clock: broken page has a hydration error, fixed page has none", async () => {
  assert.ok((await hydrationErrors("/before/clock")).errors.length > 0);
  const fixed = await hydrationErrors("/after/clock");
  assert.equal(fixed.errors.length, 0); assert.match(fixed.text, /Now: \d{4}-/);
});
async function doubleClick(kind) {
  const total = async () => (await (await fetch(`${URL}/api/${kind}/order`)).json()).total;
  const start = await total(); const page = await browser.newPage();
  await page.goto(`${URL}/${kind}/order`); await page.waitForTimeout(400);
  await page.evaluate(() => { const b = document.querySelector("#buy"); b.click(); b.click(); });
  await page.waitForFunction(() => document.querySelector("#msg").textContent === "Order placed"); await page.waitForTimeout(500);
  await page.close(); return (await total()) - start;
}
test("order: a double click creates 2 orders before the fix and 1 after", async () => {
  assert.equal(await doubleClick("before"), 2); assert.equal(await doubleClick("after"), 1);
});
test("order: the server ignores a repeated key", async () => {
  const send = () => fetch(`${URL}/api/after/order`, { method: "POST", headers: { "Idempotency-Key": "same" } }).then((r) => r.json());
  const [a, b] = await Promise.all([send(), send()]); assert.equal(a.total, b.total);
  assert.equal((await fetch(`${URL}/api/after/order`, { method: "POST" })).status, 400);
});
test("contact: bad input is a 500 before the fix and a clear 400 after", async () => {
  const post = (kind, body) => fetch(`${URL}/api/${kind}/contact`, { method: "POST", body });
  assert.equal((await post("before", "")).status, 500); assert.equal((await post("before", "{}")).status, 500);
  for (const bad of ["", "{}", "[]", "null", '{"email":5}']) assert.equal((await post("after", bad)).status, 400, bad);
  assert.deepEqual(Object.keys((await (await post("after", "{}")).json()).errors), ["email", "message"]);
  assert.equal((await post("after", JSON.stringify({ email: "a@b.co", message: "hi" }))).status, 200);
});

// Renders the real page source (with a stub kit) in headless Chrome and clicks through it.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/workspace/dgp-car/harness/package.json");
const puppeteer = require("puppeteer-core");
const LINES = ["Assumes a full-time job", "No maintenance costs", "Personal use of the car not counted", "Gig and delivery driving use", "Working exactly the hours entered (more hours = lower overhead per hour)"];

let b, p; const errs = [];
before(async () => {
  execFileSync(new URL("./build.sh", import.meta.url).pathname);
  writeFileSync("/tmp/giggity-test/index.html", '<!doctype html><html><body><div id="root"></div><script src="bundle.js"></script></body></html>');
  b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  p = await b.newPage(); await p.setViewport({ width: 390, height: 800 });
  p.on("pageerror", (e) => errs.push(String(e)));
  await p.goto("file:///tmp/giggity-test/index.html");
});
after(async () => { await b?.close(); });
const click = async (t, nth = 0) => { const ok = await p.evaluate((t, nth) => { const els = [...document.querySelectorAll("button,[role=button]")].filter((e) => e.innerText.trim().split("\n")[0] === t); if (!els[nth]) return false; els[nth].click(); return true; }, t, nth); assert.ok(ok, "button " + t); };
const type = async (label, v) => { const sel = `input[aria-label="${label}"]`; await p.click(sel); await p.keyboard.down("Control"); await p.keyboard.press("A"); await p.keyboard.up("Control"); await p.keyboard.press("Backspace"); await p.type(sel, v); };
const sel = async (label, v) => { await p.select(`select[aria-label="${label}"]`, v); };
// Vehicle entry: Make, then Model, then Year, then Odometer.
const pickCar = async (make, model, year, odo) => { await sel("Make", make); await sel("Model", model); await sel("Year", year); if (odo) await type("Odometer", odo); };
const entryOrder = () => p.evaluate(() => { const box = document.querySelector("[data-vehicle-entry]"); return box ? [...box.querySelectorAll("select,input")].map((e) => ({ label: e.getAttribute("aria-label"), value: e.value })) : null; });
const text = () => p.evaluate(() => document.body.innerText);
const metric = (l) => p.evaluate((l) => document.querySelector(`[data-metric="${l}"] b`)?.textContent, l);

test("renders with no errors", async () => {
  assert.match(await text(), /Own or Finance/);
  assert.match(await text(), /Rent or Lease/);
  assert.deepEqual(errs, []);
});

test("rent branch end to end, disclaimer pop-up with Close and I got it", async () => {
  await click("Rent or Lease");
  await type("$g", "$3.09/gallon");
  await pickCar("Nissan", "Sentra", "2025", "37218");
  await type("Total cost $", "239.46"); await type("weeks", "1");
  await type("hrs/day", "8"); await type("days/week", "5");
  await type("Miles per day", "150");
  const t = await text();
  assert.match(t, /9\.1¢/, "g = 3.09/34");
  assert.match(t, /\$34\.21/, "r = 239.46/7");
  assert.match(t, /\$5\.98/, "o = (r + g×150)/8");
  assert.doesNotMatch(t, /insurance/i);
  await click("ⓘ");
  const lines = await p.evaluate(() => [...document.querySelectorAll("[data-disclaimer-line]")].map((e) => e.textContent));
  assert.deepEqual(lines, LINES.map((l) => "• " + l));
  const dlg = await p.evaluate(() => document.querySelector("[role=dialog]")?.innerText ?? "");
  assert.match(dlg, /Close/); assert.match(dlg, /I got it/);
  assert.match(dlg, /undersells by an amount that can't be measured/);
  await click("Close");
  assert.equal(await p.$("[role=dialog]"), null, "Close hides it");
  await click("ⓘ"); await click("I got it");
  assert.equal(await p.$("[role=dialog]"), null, "I got it hides it");
  // offer: per-mile = 25/12 − g = 1.99; minutes prefilled 48 (Roadie avg) → 25/0.8 − 5.98 = 25.27
  await type("Payout $", "25"); await type("Miles", "12");
  assert.equal(await p.$eval('input[aria-label="Minutes"]', (e) => e.value), "48");
  assert.equal(await metric("Per-mile pay"), "$1.99/mi");
  assert.equal(await metric("Per-hour pay"), "$25.27/hr");
  // changing r leaves per-mile alone
  await type("Total cost $", "400");
  assert.equal(await metric("Per-mile pay"), "$1.99/mi");
  assert.notEqual(await metric("Per-hour pay"), "$25.27/hr");
  // rent flowchart data has no odometer→total cost edge
  await click("Rent");
  const d = JSON.parse(await p.$eval("[data-diagram]", (e) => e.getAttribute("data-diagram")));
  assert.ok(!d.edges.some((e) => e.from === "car" && e.to === "cost"));
});

test("own branch: m, g, c and o on screen", async () => {
  await p.reload();
  await click("Own or Finance");
  await pickCar("Nissan", "Sentra", "2025", "37218");
  await type("$g", "3.09"); await type("Miles per day", "150"); await type("w weekly hours", "40"); await type("days/week", "5");
  const t = await text();
  assert.match(t, /33\.2¢/, "m"); assert.match(t, /9\.1¢/, "g"); assert.match(t, /42\.3¢/, "c");
  assert.match(t, /\$7\.93/, "o = c×150/8");
  assert.doesNotMatch(t, /payment|insurance/i);
  await type("Payout $", "25"); await type("Miles", "12");
  assert.equal(await metric("Per-mile pay"), "$1.99/mi");
  await type("m ($/mile, editable)", "0.5");
  assert.equal(await metric("Per-mile pay"), "$1.99/mi", "m does not move per-mile pay");
});

test("odometer photo loop UI and ad-free today", async () => {
  await p.reload();
  assert.match(await text(), /Ad slot/);
  await click("Rent or Lease");
  await click("Activate"); assert.match(await text(), /Camera/);
  const notice = await p.$eval("[data-activate-notice]", (e) => e.textContent);
  assert.equal(notice, "Snap your odometer at the start and end of a gig to remove ads for the day. You only need to do it once per day. Doing it more often improves the accuracy of your numbers over time.");
  await type("Starting odometer reading (mock)", "37218");
  await click("Snap odometer photo");
  let t = await text();
  assert.match(t, /37,218/, "starting odometer recorded");
  assert.match(t, /Ad slot/, "start photo alone doesn't remove ads");
  assert.doesNotMatch(t, /Ad-free today/);
  await click("Done with gig");
  assert.match(await text(), /Only gigs where you met up at the pickup spot show here/);
  await click("Met (screenshot)");
  await click("Done with gig");
  await click("Sample Roadie gig");
  assert.match(await text(), /Close out: Sample Roadie gig/);
  await type("Closing odometer reading (mock)", "37200");
  await click("Snap closing odometer photo");
  assert.match(await text(), /lower than the starting 37218/, "lower reading rejected");
  await type("Closing odometer reading (mock)", "37230");
  await click("Snap closing odometer photo");
  t = await text();
  assert.match(t, /Closed/); assert.match(t, /Gigs with odometer miles: 1/);
  assert.doesNotMatch(t, /lower than the starting/);
  assert.match(t, /Roadie\s+13\s+48\.3\s+1\s+12\.0/, "rolling avg: minutes (12×48+52)/13 and 12 odometer miles");
  assert.match(t, /Ad-free today/, "completed pair removes ads for the day");
  assert.doesNotMatch(t, /Ad slot/);
  assert.doesNotMatch(t, /2:00:00|2 hours/i);
  await click("Activate");
  await type("Starting odometer reading (mock)", "37230");
  await click("Snap odometer photo");
  await click("Next gig starts");
  t = await text();
  assert.match(t, /Stale, skipped/);
  const rows = await p.evaluate(() => [...document.querySelectorAll("section[data-id=photos] tbody tr")].length);
  assert.equal(rows, 3, "closed + stale + auto-started, no extra");
  assert.deepEqual(errs, []);
});

test("vehicle entry dropdowns on both tabs: Make, Model, Year after both, Odometer; empty by default; fills mpg and m", async () => {
  for (const tab of ["Own or Finance", "Rent or Lease"]) {
    await p.reload();
    await click(tab);
    assert.equal((await p.$$("[data-vehicle-entry]")).length, 1, `${tab}: one vehicle entry`);
    assert.deepEqual(await entryOrder(), [{ label: "Make", value: "" }], `${tab}: only Make first, empty`);
    assert.doesNotMatch(await text(), /example data covers/i, `${tab}: banner gone`);
    await sel("Make", "Nissan");
    assert.deepEqual((await entryOrder()).map((e) => e.label), ["Make", "Model"], `${tab}: Model after Make`);
    const modelOpts = await p.$$eval('select[aria-label="Model"] option', (os) => os.map((o) => o.value).filter(Boolean));
    assert.ok(modelOpts.includes("Sentra") && !modelOpts.includes("Civic"), `${tab}: models filtered by make`);
    await sel("Model", "Sentra");
    assert.deepEqual((await entryOrder()).map((e) => e.label), ["Make", "Model", "Year"], `${tab}: Year after Make and Model`);
    const yearOpts = await p.$$eval('select[aria-label="Year"] option', (os) => os.map((o) => o.value).filter(Boolean));
    assert.deepEqual(yearOpts, ["2025", "2020"], `${tab}: years available for Nissan Sentra`);
    assert.ok((await entryOrder()).every((e) => e.value === "" || e.label === "Make" || e.label === "Model"), "nothing prefilled");
    await sel("Year", "2025");
    assert.deepEqual((await entryOrder()).map((e) => e.label), ["Make", "Model", "Year", "Odometer"], `${tab}: Odometer last`);
    await type("Odometer", "37218");
    await type("$g", "3.09");
    const t = await text();
    assert.equal(await p.$eval('input[aria-label="mpg (editable)"]', (e) => e.value), "34", `${tab}: mpg filled`);
    assert.match(t, /9\.1¢/, `${tab}: g = 3.09/34`);
    if (tab === "Own or Finance") {
      assert.equal(await p.$eval('input[aria-label="m ($/mile, editable)"]', (e) => e.value), "0.3318", "m filled");
      assert.match(t, /33\.2¢/, "m chip"); assert.match(t, /42\.3¢/, "c chip");
    }
  }
  assert.deepEqual(errs, []);
});

test("promotions UI on both tabs: gas discount lowers g, per-mile and o; promo raises both readouts; 0 changes nothing", async () => {
  for (const tab of ["Own or Finance", "Rent or Lease"]) {
    await p.reload();
    await click(tab);
    await pickCar("Nissan", "Sentra", "2025", "37218");
    await type("$g", "3.09"); await type("Miles per day", "150"); await type("hrs/day", "8"); await type("days/week", "5");
    if (tab === "Rent or Lease") { await type("Total cost $", "239.46"); await type("weeks", "1"); }
    await type("Payout $", "25"); await type("Miles", "12"); await type("Minutes", "45");
    const read = async () => (await text());
    const base = { pm: await metric("Per-mile pay"), ph: await metric("Per-hour pay"), t: await read() };
    const go = (t) => (t.match(/o = \$[\d.]+\/hr/) || [""])[0];
    assert.equal(await p.$eval('input[aria-label="Gas discount ¢/gallon (optional)"]', (e) => e.value), "", "discount empty by default (= 0)");
    assert.equal(await p.$eval('input[aria-label="Promo or bonus $ (optional)"]', (e) => e.value), "", "promo empty by default (= 0)");
    await type("Gas discount ¢/gallon (optional)", "0"); await type("Promo or bonus $ (optional)", "0");
    assert.equal(await metric("Per-mile pay"), base.pm, "0 discount/promo: per-mile unchanged");
    assert.equal(await metric("Per-hour pay"), base.ph, "0 discount/promo: per-hour unchanged");
    await type("Gas discount ¢/gallon (optional)", "10");
    const t1 = await read();
    assert.match(t1, /Effective \$g = \$2\.99\/gallon/);
    const num = (v) => parseFloat(v.replace(/[^0-9.\-−]/g, "").replace("−", "-"));
    assert.ok(num(await metric("Per-mile pay")) > num(base.pm), `${tab}: discount raises per-mile pay`);
    assert.ok(parseFloat(go(t1).slice(5)) < parseFloat(go(base.t).slice(5)), `${tab}: discount lowers o (${go(base.t)} -> ${go(t1)})`);
    const pm1 = num(await metric("Per-mile pay")), ph1 = num(await metric("Per-hour pay"));
    await type("Promo or bonus $ (optional)", "5");
    assert.ok(num(await metric("Per-mile pay")) > pm1, `${tab}: promo raises per-mile`);
    assert.ok(num(await metric("Per-hour pay")) > ph1, `${tab}: promo raises per-hour`);
    const pm2 = num(await metric("Per-mile pay"));
    assert.ok(Math.abs(pm2 - pm1 - 5 / 12) < 0.011, `promo adds 5/12 per mile (${pm1} -> ${pm2}, tab ${tab})`);
  }
  assert.deepEqual(errs, []);
});

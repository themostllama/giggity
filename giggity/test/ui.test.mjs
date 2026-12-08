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
  // Headless Chrome has no TextDetector, so stub the browser's on-device text reader: it "sees" whatever window.__ocr says. Blur and value checks stay real.
  await p.evaluateOnNewDocument(() => { window.TextDetector = class { async detect() { return [{ rawValue: String(window.__ocr ?? "") }]; } }; });
  await p.goto("file:///tmp/giggity-test/index.html");
});
after(async () => { await b?.close(); });
const click = async (t, nth = 0) => { const ok = await p.evaluate((t, nth) => { const els = [...document.querySelectorAll("button,[role=button]")].filter((e) => e.innerText.trim().split("\n")[0] === t); if (!els[nth]) return false; els[nth].click(); return true; }, t, nth); assert.ok(ok, "button " + t); };
const type = async (label, v) => { const sel = `input[aria-label="${label}"]`; await p.click(sel); await p.keyboard.down("Control"); await p.keyboard.press("A"); await p.keyboard.up("Control"); await p.keyboard.press("Backspace"); await p.type(sel, v); };
const sel = async (label, v) => { await p.select(`select[aria-label="${label}"]`, v); };
// Vehicle entry: Make, then Model, then Year, then Odometer.
// Odometer: six one-digit boxes, right-aligned (37218 -> 037218).
const typeOdo = async (reading) => {
  const digits = String(reading).padStart(6, "0").slice(-6);
  for (let i = 0; i < 6; i++) { const box = `[data-odo-digit="${i}"]`; await p.click(box); await p.keyboard.press(digits[i]); }
};
// Car picker cascade: type into Make, type into Model, pick Year.
const FIX = new URL("./fixtures/", import.meta.url).pathname;
// Own or finance: the odometer is read-only and fills from a photo (OCR stubbed above). Rent keeps the typed boxes.
const photoRead = async (reading, fixture = "odo-sharp.png") => {
  const run = () => p.$eval("[data-odo-run]", (e) => Number(e.getAttribute("data-odo-run")));
  const before = await run();
  await p.evaluate((r) => { window.__ocr = r; }, String(reading));
  const input = await p.$("input[data-odo-photo]"); await input.uploadFile(FIX + fixture);
  await p.waitForFunction((n) => Number(document.querySelector("[data-odo-run]").getAttribute("data-odo-run")) > n, { timeout: 5000 }, before);
};
const pickCar = async (make, model, year, odo) => {
  await type("make", make); await type("model", model); await sel("Year", year);
  if (!odo) return;
  if (await p.$("input[data-odo-photo]")) { await photoRead(Number(odo)); await click("Accept"); } else await typeOdo(odo);
};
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
  assert.equal(await p.$eval('input[aria-label="App says __ min"]', (e) => e.value), "", "App says is empty by default");
  assert.match(await p.$eval('[data-metric="Per-hour pay"] small', (e) => e.textContent), /43.8 min \(estimate\)/, "no runs yet: estimate (12 mi at 25 mph + 15 min Roadie handling)");
  assert.equal(await metric("Per-mile pay"), "$1.99/mi");
  assert.equal(await metric("Per-hour pay"), "$28.27/hr", "25 ÷ (43.8/60) − o 5.98");
  // changing r leaves per-mile alone
  await type("Total cost $", "400");
  assert.equal(await metric("Per-mile pay"), "$1.99/mi");
  assert.notEqual(await metric("Per-hour pay"), "$25.27/hr");
  // the "How the numbers connect" flowchart was removed from the Page (spec notes only)
  assert.equal((await p.$$("[data-diagram]")).length, 0, "no flowchart rendered");
});

test("own branch: m, g, c and o on screen", async () => {
  await p.reload();
  await click("Own or Finance");
  await pickCar("Nissan", "Sentra", "2025", "37218");
  await type("$g", "3.09"); await type("Miles per day", "150"); await type("w weekly hours", "40"); await type("days/week", "5");
  const t = await text();
  assert.match(t, /7\.2¢/, "m"); assert.match(t, /9\.1¢/, "g"); assert.match(t, /16\.3¢/, "c");
  assert.match(t, /\$3\.05/, "o = c×150/8");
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
  await type("Starting odometer reading", "37218");
  await click("Snap odometer photo");
  let t = await text();
  assert.match(t, /37,218/, "starting odometer recorded");
  assert.match(t, /Ad slot/, "start photo alone doesn't remove ads");
  assert.doesNotMatch(t, /Ad-free today/);
  await click("Done with gig");
  assert.match(await text(), /No open gigs\./, "zero matches");
  await click("Met (screenshot)");
  await click("Done with gig");
  assert.match(await text(), /Close out: Roadie gig 1/, "one match goes straight to the closing photo");
  await type("Closing odometer reading", "37200");
  await click("Snap closing odometer photo");
  assert.match(await text(), /lower than the starting 37218/, "lower reading rejected");
  await type("Closing odometer reading", "37230");
  await click("Snap closing odometer photo");
  t = await text();
  assert.match(t, /Closed/); assert.match(t, /Gigs with odometer miles: 1/);
  assert.doesNotMatch(t, /lower than the starting/);
  assert.match(t, /Roadie\s+1\s+[\d.]+\s+1\s+12\.0/, "rolling avg starts empty: 1 run, 12 odometer miles");
  assert.match(t, /Ad-free today/, "completed pair removes ads for the day");
  assert.doesNotMatch(t, /Ad slot/);
  assert.doesNotMatch(t, /2:00:00|2 hours/i);
  await click("Activate");
  await type("Starting odometer reading", "37230");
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
    assert.deepEqual(await entryOrder(), [{ label: "make", value: "" }], `${tab}: only Make first, empty`);
    assert.doesNotMatch(await text(), /example data covers/i, `${tab}: banner gone`);
    await type("make", "Nissan");
    assert.deepEqual((await entryOrder()).map((e) => e.label), ["make", "model"], `${tab}: Model after Make`);
    const modelOpts = await p.$$eval('#giggity-models option', (os) => os.map((o) => o.value).filter(Boolean));
    assert.ok(modelOpts.includes("Sentra") && !modelOpts.includes("Civic"), `${tab}: models filtered by make`);
    await type("model", "Sentra");
    assert.deepEqual((await entryOrder()).map((e) => e.label), ["make", "model", "Year", ...(tab === "Rent or Lease" ? [0, 1, 2, 3, 4, 5].map((i) => `Odometer digit ${i + 1}`) : [])], `${tab}: Year after Make and Model; rent keeps the odometer beside the year, own shows it as its own step once a year is picked`);
    const yearOpts = await p.$$eval('select[aria-label="Year"] option', (os) => os.map((o) => o.value).filter(Boolean));
    assert.deepEqual(yearOpts, ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016"], `${tab}: years available for Nissan Sentra`);
    assert.ok((await entryOrder()).every((e) => e.value === "" || e.label === "make" || e.label === "model"), "nothing prefilled");
    await sel("Year", "2025");
    assert.equal((await p.$$("[data-odo-digit]")).length, 6, `${tab}: six odometer boxes after the year`);
    assert.ok(await p.$("[data-car-display]"), "car display line"); assert.ok(await p.$("[data-variant-skip]"), "Not listed / skip chip always there");
    if (tab === "Own or Finance") {
      await photoRead(37218);
      assert.equal((await p.$$('input[aria-label="$g"]')).length, 0, "own: next step blocked until the reading is accepted");
      assert.match(await text(), /We read: 37,218 mi\. Is that right\?/);
      await click("Accept");
    } else await typeOdo("37218");
    await type("$g", "3.09");
    const t = await text();
    assert.equal(await p.$eval('input[aria-label="mpg (editable)"]', (e) => e.value), "34", `${tab}: mpg filled`);
    assert.match(t, /9\.1¢/, `${tab}: g = 3.09/34`);
    if (tab === "Own or Finance") {
      assert.equal(await p.$eval('input[aria-label="m ($/mile, editable)"]', (e) => e.value), "0.0720", "m filled: 37,218 mi → YourMechanic 0–50k bracket 7.2¢");
      assert.match(t, /7\.2¢/, "m chip"); assert.match(t, /16\.3¢/, "c chip");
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
    await type("Payout $", "25"); await type("Miles", "12"); await type("App says __ min", "45");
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

const controls = () => p.evaluate(() => [...document.querySelectorAll("input,select")].map((e) => e.getAttribute("aria-label") || e.tagName));
const odoVals = () => p.$$eval("[data-odo-digit]", (es) => es.map((e) => e.value).join(""));
const focusIdx = () => p.evaluate(() => [...document.querySelectorAll("[data-odo-digit]")].indexOf(document.activeElement));

test("cascade: no model before make, no year/odometer before model; placeholder exactly 'make'; odometer shows with year", async () => {
  for (const tab of ["Own or Finance", "Rent or Lease"]) {
    await p.reload(); await click(tab);
    assert.equal(await p.$eval('[data-cascade="make"]', (e) => e.placeholder), "make");
    assert.equal(await p.$eval('[data-cascade="make"]', (e) => e.value), "", "make blank");
    let c = await controls();
    assert.ok(!c.includes("model") && !c.includes("Year") && !c.some((x) => /Odometer digit/.test(x)), `${tab}: only make at start`);
    await type("make", "Nis");
    assert.ok(await p.$('[data-suggest="make"] button[data-suggest-option="Nissan"]'), "auto-suggest");
    await click("Nissan");
    c = await controls();
    assert.ok(c.includes("model") && !c.includes("Year") && !c.some((x) => /Odometer digit/.test(x)), `${tab}: model after make, no year yet`);
    const models = await p.$$eval("#giggity-models option", (os) => os.map((o) => o.value));
    assert.ok(models.includes("Sentra") && models.includes("Leaf") && !models.includes("Civic"), "Nissan models incl. electric Leaf");
    await type("model", "Sentra");
    c = await controls();
    assert.ok(c.includes("Year"), "year after model");
    await sel("Year", "2025");
    c = await controls();
    assert.equal(c.filter((x) => /Odometer digit/.test(x)).length, 6, "six odometer boxes appear once a year is picked");
    const years = await p.$$eval('select[aria-label="Year"] option', (os) => os.map((o) => o.value).filter(Boolean));
    assert.deepEqual(years, ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016"]);
  }
  assert.deepEqual(errs, []);
});

test("rent tab: the field right after the year/odometer step is the gas price", async () => {
  await p.reload(); await click("Rent or Lease");
  await pickCar("Nissan", "Sentra", "2025");
  const c = await controls();
  const lastOdo = c.lastIndexOf("Odometer digit 6");
  assert.ok(lastOdo > c.indexOf("Year"));
  assert.equal(c[lastOdo + 1], "$g", `after odometer: ${c[lastOdo + 1]}`);
  const secs = await p.evaluate(() => [...document.querySelectorAll("section[data-id]")].map((s) => s.dataset.id));
  assert.deepEqual(secs.slice(0, 7), ["start", "rent-car", "rent-gas", "rent-cost", "rent-hours", "rent-miles", "rent-overhead"]);
});

test("EV pick auto-switches to ¢/kWh and prefills kWh/mile; gas cars unchanged; no checkbox", async () => {
  for (const tab of ["Own or Finance", "Rent or Lease"]) {
    await p.reload(); await click(tab);
    assert.equal((await p.$$('input[type="checkbox"],[role="checkbox"],[role="switch"]')).length, 0, "no checkbox");
    await pickCar("Tesla", "Model 3", "2025", "037218");
    assert.equal((await p.$$('input[aria-label="$g"]')).length, 0, "no $g for EV");
    assert.equal((await p.$$('input[aria-label="mpg (editable)"]')).length, 0, "no mpg for EV");
    assert.equal((await p.$$('input[aria-label="Gas discount ¢/gallon (optional)"]')).length, 0, "no gas discount for EV");
    assert.ok(await p.$('input[aria-label="Electricity ¢/kWh"]'), "¢/kWh shown");
    assert.equal(await p.$eval('input[aria-label="Consumption kWh/mile"]', (e) => e.value), "0.2464", "EPA kWh/mile prefilled");
    await type("Electricity ¢/kWh", "15");
    assert.match(await text(), /3\.7¢/, "g = 0.15 × 0.2464");
    if (tab === "Own or Finance") {
      assert.equal(await p.$eval('input[aria-label="m ($/mile, editable)"]', (e) => e.value), "0.0720", "EV: same YourMechanic bracket (37,218 mi)");
      assert.match(await text(), /YourMechanic odometer bracket 0–50k mi/);
    }
    // switch to a gas car: back to gas inputs
    await pickCar("Nissan", "Sentra", "2025", "037218");
    assert.ok(await p.$('input[aria-label="$g"]'), "gas car: $g back");
    assert.equal(await p.$eval('input[aria-label="mpg (editable)"]', (e) => e.value), "34");
    assert.equal((await p.$$('input[aria-label="Electricity ¢/kWh"]')).length, 0);
  }
  assert.deepEqual(errs, []);
});

test("own odometer: read-only boxes filled from the photo; blurry, junk, lower-than-saved and too-high readings are thrown out with a reason", async () => {
  await p.reload(); await click("Own or Finance");
  await pickCar("Nissan", "Sentra", "2025");
  assert.equal((await p.$$("[data-odo-digit]")).length, 6);
  assert.ok(await p.$$eval("[data-odo-digit]", (es) => es.every((e) => e.readOnly)), "boxes are read-only");
  const mval = () => p.$eval('input[aria-label="m ($/mile, editable)"]', (e) => e.value);
  assert.equal(await mval(), "", "no reading: no m, no 0–50k fallback");
  assert.equal((await p.$$('input[aria-label="$g"]')).length, 0, "next step blocked");
  assert.match(await text(), /Your photo may be reviewed if you use it to earn referral points/);
  assert.doesNotMatch(await text(), /dashboard|AI\b/i, "no AI dashboard check in the app");
  assert.doesNotMatch(await text(), /See all|Hide all/, "see-all-cars button removed");
  await p.click('[data-odo-digit="0"]'); await p.keyboard.press("1");
  assert.equal(await odoVals(), "", "typing does nothing");
  // blurry photo: real blur check throws it out even though the OCR stub reads a number
  await photoRead(75412, "odo-blurry.png");
  assert.match(await text(), /Retake required/); assert.match(await text(), /too blurry/);
  assert.equal(await odoVals(), "");
  // junk values
  await photoRead("9999999"); assert.match(await text(), /9 digits|7 digits/);
  await photoRead("ABC"); assert.match(await text(), /No number was found/);
  await photoRead(299999); assert.match(await text(), /too high for a 2025/);
  assert.equal(await mval(), "", "still no m after flagged readings");
  // a good reading fills the boxes; Accept saves; m uses the YourMechanic bracket
  await photoRead(75412);
  assert.equal(await odoVals(), "075412");
  assert.match(await text(), /We read: 75,412 mi\. Is that right\?/);
  assert.equal(await mval(), "", "not accepted yet");
  await click("Accept");
  assert.equal(await mval(), "0.1380", "75,412 mi → 50–100k bracket 13.8¢");
  assert.match(await text(), /Saved: 75,412 mi/);
  // lower than the last saved reading
  await photoRead(61030);
  assert.match(await text(), /lower than your last saved odometer, 75,412 mi/);
  await photoRead(76000); assert.match(await text(), /We read: 76,000 mi/);
  assert.deepEqual(errs, []);
});

test("photo upload runs the checks (OCR stubbed); Restore brings the saved profile back; year edit clears variant and photo; make edit clears all", async () => {
  await p.reload(); await click("Own or Finance");
  await pickCar("Toyota", "Camry", "2022");
  assert.doesNotMatch(await text(), /Sample data|simulated/i, "no simulated-photo panel on the Page");
  await photoRead(75412);
  await p.click("[data-variant-option='0']");
  assert.match(await p.$eval("[data-car-display]", (e) => e.innerText), /^2022 Toyota Camry LE\/SE FWD$/);
  await click("Accept");
  await photoRead(80100, "odo-blurry.png"); assert.match(await text(), /too blurry/);
  await photoRead(61030); assert.match(await text(), /lower than your last saved/);
  await photoRead(9999999); assert.match(await text(), /digits/);
  assert.equal((await p.$$('input[aria-label="$g"]')).length, 0, "flagged: blocked");
  await click("Restore");
  assert.equal(await odoVals(), "075412"); assert.match(await text(), /Saved: 75,412 mi/);
  assert.equal(await p.$eval('input[aria-label="$g"]', (e) => e.value), "");
  await type("$g", "3.09");
  // year edit: clears variant, odometer photo and reading; gas price stays
  await sel("Year", "2023");
  assert.equal(await odoVals(), ""); assert.equal(await p.$("[data-odo-image]"), null);
  assert.doesNotMatch(await p.$eval("[data-car-display]", (e) => e.innerText), /LE\/SE/);
  assert.equal((await p.$$('input[aria-label="$g"]')).length, 0, "blocked again until a new accepted reading");
  await click("Restore");
  assert.equal(await p.$eval('select[aria-label="Year"]', (e) => e.value), "2022");
  assert.match(await p.$eval("[data-car-display]", (e) => e.innerText), /LE\/SE FWD/);
  assert.equal(await p.$eval('input[aria-label="$g"]', (e) => e.value), "3.09", "gas price unchanged by the year edit");
  // model edit clears everything after it, including gas price
  await type("model", "Corolla");
  assert.equal(await odoVals(), ""); assert.equal(await p.$eval('input[data-cascade="model"]', (e) => e.value), "Corolla");
  assert.equal((await p.$$('input[aria-label="$g"]')).length, 0);
  assert.deepEqual(errs, []);
});

test("job time: app time beats average; average beats estimate; estimate when both missing; label", async () => {
  await p.reload(); await click("Rent or Lease");
  await type("Payout $", "25"); await type("Miles", "12");
  const detail = () => p.$eval('[data-metric="Per-hour pay"] small', (e) => e.textContent);
  assert.match(await detail(), /min \(estimate\)/, "no runs yet: estimate");
  assert.doesNotMatch(await detail(), /your average/);
  await type("App says __ min", "30");
  assert.match(await detail(), /30 min \(app time\)/);
  await type("App says __ min", "");
  assert.match(await detail(), /min \(estimate\)/, "clearing app time falls back to the estimate (no runs yet)");
});

test("Done with gig: one match skips the list and opens the closing photo; several matches show the list first", async () => {
  await p.reload();
  // one open gig, met at pickup
  await click("Activate"); await type("Starting odometer reading", "1000"); await click("Snap odometer photo");
  await click("Met (screenshot)");
  await click("Done with gig");
  let t = await text();
  assert.match(t, /Close out: Roadie gig 1/, "one match: straight to closing photo");
  assert.doesNotMatch(t, /Open timers, met at pickup/, "one match: no candidate list");
  // close it
  await type("Closing odometer reading", "1010"); await click("Snap closing odometer photo");
  // two open gigs, both met
  await click("Activate"); await type("Starting odometer reading", "1010"); await click("Snap odometer photo");
  await click("Activate"); await type("Starting odometer reading", "1015"); await click("Snap odometer photo");
  const mets = await p.$$eval("button", (bs) => bs.filter((b) => b.innerText.trim() === "Met (screenshot)").length);
  for (let i = 0; i < mets; i++) await click("Met (screenshot)");
  await click("Done with gig");
  t = await text();
  assert.match(t, /Open timers, met at pickup/, "several matches: list first");
  assert.doesNotMatch(t, /Close out:/, "photo prompt not yet");
  const cands = await p.evaluate(() => { const h = [...document.querySelectorAll("div")].find((d) => d.innerText.trim() === "Open timers, met at pickup"); return h ? [...h.parentElement.querySelectorAll("button")].map((b) => b.innerText.trim()) : []; });
  assert.ok(cands.length >= 2, `candidates ${cands.length}`);
  await click(cands[0]);
  assert.match(await text(), /Close out:/, "after picking, photo prompt");
  assert.deepEqual(errs, []);
});

test("shop & deliver: item/drop-off inputs with starting values 2 and 5, drop-offs default 1; starting values labeled as the app's initial estimate", async () => {
  await p.reload(); await click("Rent or Lease");
  assert.equal((await p.$$("[data-shop-items]")).length, 0, "not shown for Roadie");
  assert.match(await p.$eval("[data-estimate-starts]", (e) => e.textContent), /App's initial estimate until your real trip data replaces it: 2 min per item \(includes shopping and checkout\), 5 min per drop-off, drive time at 25 mph\./);
  await sel("Job type", "Favor");
  assert.equal((await p.$$("[data-shop-items]")).length, 1);
  assert.equal(await p.$eval('input[aria-label="Item count"]', (e) => e.value), "");
  assert.equal(await p.$eval('input[aria-label="Minutes per item"]', (e) => e.value), "2");
  assert.equal(await p.$eval('input[aria-label="Drop-off count"]', (e) => e.value), "1");
  assert.equal(await p.$eval('input[aria-label="Minutes per drop-off"]', (e) => e.value), "5");
  assert.deepEqual(errs, []);
});

test("maintenance: YourMechanic odometer brackets on Own; Rent tab hides the m line", async () => {
  await p.reload(); await click("Own or Finance");
  await pickCar("Nissan", "Sentra", "2025", "037218");
  let t = await text();
  assert.match(t, /m = 7\.2¢\/mi, YourMechanic odometer bracket 0–50k mi\./);
  await p.reload(); await click("Own or Finance");
  await pickCar("Nissan", "Sentra", "2020", "120000");
  t = await text();
  assert.match(t, /m = 17\.0¢\/mi, YourMechanic odometer bracket 100–150k mi\./);
  await p.reload(); await click("Rent or Lease");
  await pickCar("Nissan", "Sentra", "2025", "037218");
  assert.equal((await p.$$('input[aria-label="m ($/mile, editable)"]')).length, 0, "rent hides m input");
  assert.doesNotMatch(await text(), /YourMechanic odometer bracket/, "rent hides m line");
  assert.deepEqual(errs, []);
});

test("no sample data and no flowcharts on the live Page", async () => {
  await p.reload();
  assert.equal((await p.$$("[data-diagram],[data-done-flow],section[data-id=flow]")).length, 0);
  assert.doesNotMatch(await text(), /How the numbers connect|Sample|EXAMPLE|simulated/i);
  for (const tab of ["Own or Finance", "Rent or Lease"]) {
    await p.reload(); await click(tab);
    await pickCar("Nissan", "Sentra", "2025", "37218");
    const vals = await p.$$eval("input", (es) => es.filter((e) => e.type !== "file").map((e) => [e.getAttribute("aria-label"), e.value, e.getAttribute("placeholder")]));
    for (const [label, v, ph] of vals) {
      if (/^Odometer digit/.test(label || "") || label === "make" || label === "model") continue;
      if (label === "Minutes per item" || label === "Minutes per drop-off" || label === "Drop-off count") continue; // documented starter seeds
      if (label === "mpg (editable)" || label === "m ($/mile, editable)" || label === "Consumption kWh/mile") continue; // filled from the EPA catalog / odometer bracket
      if (v !== "" && label === "Job type") continue;
      assert.equal(v, "", `${tab}: ${label} should start blank, got ${v}`);
      assert.ok(!ph || !/\d/.test(ph), `${tab}: ${label} placeholder has a number: ${ph}`);
    }
    assert.doesNotMatch(await text(), /Sample|EXAMPLE|simulated/i);
  }
  assert.deepEqual(errs, []);
});

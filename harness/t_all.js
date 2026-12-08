const puppeteer = require("puppeteer-core");
const fs = require("fs");
const SH = "/workspace/dgp-car/shots";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.setViewport({ width: 420, height: 900, deviceScaleFactor: 2 });
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  const log = []; let pass = 0, fail = 0;
  const L = (...a) => log.push(a.join(" "));
  const check = (n, c, d) => { c ? pass++ : fail++; L(c ? "PASS" : "FAIL", n, d === undefined ? "" : "-> " + d); };
  const val = (l) => p.$eval(`[aria-label="${l}"]`, (e) => e.value).catch(() => "(absent)");
  const has = (l) => p.$(`[aria-label="${l}"]`).then((e) => !!e);
  const txt = (t) => p.$eval(`[data-testid="${t}"]`, (e) => e.innerText).catch(() => null);
  const opts = (l) => p.$$eval(`[aria-label="${l}"] option`, (o) => o.map((x) => x.value));
  const body = () => p.evaluate(() => document.body.innerText);
  const setRange = async (l, v) => { for (const x of [v + 1, v]) await p.$eval(`input[aria-label="${l}"]`, (el, v) => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set; set.call(el, String(v)); el.dispatchEvent(new Event("input", { bubbles: true })); }, x); };
  const typeInto = async (l, t) => { await p.$eval(`input[aria-label="${l}"]`, (el) => { el.focus(); el.select(); }); await p.keyboard.press("Backspace"); if (t !== "") await p.type(`input[aria-label="${l}"]`, t); await sleep(80); };
  const sel = async (l, v) => { await p.select(`select[aria-label="${l}"]`, v); await sleep(120); };
  const props = () => p.$$eval('[data-testid="props"] tr', (rows) => { const o = {}; rows.forEach((r) => { const t = r.querySelectorAll("td"); o[t[0].innerText] = t[1].innerText; }); return o; });
  const shot = async (n) => { await sleep(150); await p.screenshot({ path: `${SH}/${n}.png`, fullPage: true }); L("SHOT", `${SH}/${n}.png`); };
  const hours = async (h) => { await p.$eval('[aria-label="Hours worked"]', (el, h) => { el.scrollTop = h * 36; el.dispatchEvent(new Event("scroll", { bubbles: true })); }, h); await sleep(150); };
  const ypos = (sels) => p.evaluate((sels) => sels.map((s) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect().top + window.scrollY : null; }), sels);
  const ORDER = [
    ["mode", '[aria-label="Your car situation"]'], ["gas", 'input[aria-label="Gas price"]'], ["mpg-text", '[data-testid="sec-mpg"]'], ["mpg-entry", '[aria-label="MPG entry"]'],
    ["mpg-value", '[aria-label="Average MPG"]'], ["make", '[aria-label="Make"]'], ["model/year/odo row", '[data-testid="rent-row"]'], ["car cost", '[data-testid="sec-carcost"]'],
    ["hours+company row", '[data-testid="sec-work"]'], ["mph", '[data-testid="sec-mph"]'], ["type of pay", '[aria-label="Type of pay"]'], ["total cost per mile", '[data-testid="total-cpm"]'],
    ["cost per hour summary", '[data-testid="summary"]'], ["you keep per hour", '[data-testid="keep"]'], ["footer", '[data-testid="sec-footer"]'],
  ];
  const checkOrder = async (mode) => {
    const ys = await ypos(ORDER.map((o) => o[1]));
    const missing = ORDER.filter((o, i) => ys[i] === null).map((o) => o[0]);
    let ok = missing.length === 0;
    for (let i = 1; i < ys.length; i++) if (ys[i] !== null && ys[i - 1] !== null && !(ys[i] >= ys[i - 1])) { ok = false; L("  order break", mode, ORDER[i - 1][0], ys[i - 1], ">", ORDER[i][0], ys[i]); }
    // the model/year/odometer row: all three in one row
    const row = await p.evaluate(() => ["Model", "Year", "Odometer (optional)"].map((l) => { const e = document.querySelector(`[aria-label="${l}"]`); return e ? Math.round(e.getBoundingClientRect().top) : null; }));
    const oneRow = row.every((v) => v !== null) && Math.max(...row) - Math.min(...row) < 5;
    check(`${mode}: DOM order top to bottom (${ORDER.map((o) => o[0]).join(" > ")})`, ok, missing.length ? "missing " + missing.join(", ") : ys.map(Math.round).join(","));
    check(`${mode}: Model, Year, Odometer in one row`, oneRow, row.join(","));
    check(`${mode}: no gas price slider`, !(await p.$('input[type=range][aria-label="Gas price"]')));
    check(`${mode}: no separate top gig picker (only one Gig company select)`, (await p.$$('[aria-label="Gig company"]')).length === 1 && (await p.$$('[aria-label="Pick a gig"]')).length === 0);
    check(`${mode}: no insurance field`, !/insurance/i.test(await p.evaluate(() => [...document.querySelectorAll("input,select")].map((e) => e.getAttribute("aria-label")).join(" "))));
  };
  const fillCommon = async () => {
    await hours(8); await sel("Gig company", "flex");
    await sel("Type of pay", "avg"); await typeInto("Average pay per hour ($)", "22");
  };

  for (const mode of ["own", "rent"]) {
    await p.goto("file://" + __dirname + "/index2.html"); await sleep(300);
    await sel("Your car situation", mode);
    check(`${mode}: gas field '--' empty`, (await val("Gas price")) === "" && (await p.$eval('input[aria-label="Gas price"]', (e) => e.placeholder)) === "--");
    check(`${mode}: MPG entry options --/Average/Range`, JSON.stringify(await opts("MPG entry")) === JSON.stringify(["", "avg", "range"]), JSON.stringify(await opts("MPG entry")));
    check(`${mode}: Make shown at '--', no row yet`, (await val("Make")) === "" && !(await p.$('[data-testid="rent-row"]')));
    check(`${mode}: prompt shown before gas/MPG`, ((await txt("rent-prompt")) || "").includes("Enter gas price and MPG"));
    await typeInto("Gas price", "3.00");
    await sel("Make", "Nissan");
    check(`${mode}: picking make shows Model, Year, Odometer together`, (await has("Model")) && (await has("Year")) && (await has("Odometer (optional)")));
    await sel("Model", (await opts("Model")).find((v) => /Sentra/.test(v)));
    const years = (await opts("Year")).filter((v) => v);
    L(`${mode}: Sentra years`, years.join(","));
    await sel("Year", "2025");
    check(`${mode}: Sentra 2025 auto-fills Average 34`, (await val("MPG entry")) === "avg" && (await val("Average MPG")) === "34", await val("Average MPG"));
    if (mode === "rent") { await setRange("Rental total paid", 239); await setRange("Rental days", 7); }
    await fillCommon();
    await checkOrder(mode === "own" ? "Own" : "Rent/Lease");
    await shot(`order-${mode}`);
    // gas per mile = price / MPG
    const gpm = await txt("gas-per-mile");
    check(`${mode}: gas per mile = $3.00 / 34 = ${(3 / 34).toFixed(2)}`, gpm.includes(`$${(3 / 34).toFixed(2)} (at 34 mpg`), gpm);
    // live update: change gas price, no button
    await typeInto("Gas price", "3.40");
    const gpm2 = await txt("gas-per-mile");
    check(`${mode}: live update gas 3.40 -> ${(3.4 / 34).toFixed(2)}/mi, no button`, gpm2.includes(`$${(3.4 / 34).toFixed(2)}`) && (await p.$$("button")).length === 0, gpm2);
    const k1 = await txt("keep");
    await typeInto("Average pay per hour ($)", "25");
    const k2 = await txt("keep");
    check(`${mode}: You keep per hour updates live when pay changes`, k1 && k2 && k1 !== k2, `${k1} -> ${k2}`);
    if (mode === "own") {
      const c25 = await txt("own-cpm");
      const pr25 = await props();
      const labs = await p.$$eval('[aria-label="Year"] option', (o) => o.map((x) => [x.value, x.textContent]));
      L("  Own Sentra year labels:", JSON.stringify(labs));
      const old = labs.filter((l) => l[0] && !/MPG only/.test(l[1])).map((l) => l[0]).sort()[0];
      const mpgOnly = labs.filter((l) => /MPG only/.test(l[1])).map((l) => l[0]).sort()[0];
      await sel("Year", old);
      await sleep(150);
      const c0 = await txt("own-cpm");
      const ex = await p.$eval('[data-testid="sec-carcost"]', (e) => e.innerText);
      const now = new Date().getFullYear();
      check(`Own: Sentra ${old} age = ${now} - ${old} = ${now - Number(old)}`, ex.includes(`Adjusted for age ${now - Number(old)} years`) && ex.includes(`${now} minus the ${old} model year`), ex.split("\n").filter((l) => /age/.test(l))[0]);
      check(`Own: Sentra 2025 vs ${old} cost per mile differs (age-based maintenance)`, c25 !== c0, `${c25} vs ${c0}`);
      L("  Sentra 2025:", c25, "| Sentra", old, ":", c0);
      await typeInto("Odometer (optional)", "150000");
      check("Own: odometer does not change car cost per mile", (await txt("own-cpm")) === c0);
      if (mpgOnly) {
        await sel("Year", mpgOnly);
        const t = await txt("own-cpm");
        check(`Own: Sentra ${mpgOnly} (MPG only) falls back to typed cost per mile, MPG ${await val("Average MPG")} filled`, /No Edmunds cost-to-own figure/.test(t || "") && (await has("Cost per mile, not gas ($, needed for Own)")) && Number(await val("Average MPG")) > 0, t);
        await sel("Year", old);
      }
      // manual MPG override clears car -> manual cost per mile fallback
      await sel("Average MPG", "30");
      check("Own: choosing MPG resets Make to '--' and hides row", (await val("Make")) === "" && !(await p.$('[data-testid="rent-row"]')));
      check("Own: no car -> manual cost-per-mile box shown", await has("Cost per mile, not gas ($, needed for Own)"));
      await typeInto("Cost per mile, not gas ($, needed for Own)", "0.25");
      const tc = await txt("total-cpm");
      check("Own: total cost per mile = gas 3.40/30 + 0.25", tc.includes(`$${(3.4 / 30 + 0.25).toFixed(2)}`), tc);
      const pr = await props();
      check("Own: car cost per hour = 0.25 x 20-37 mi", (pr["Car cost per hour"] || "").startsWith("$5.00–$9.25"), pr["Car cost per hour"]);
    } else {
      const tc = await txt("total-cpm");
      const daily = 239 / 7, lo = 3.4 / 34 + daily / 8 / 37, hi = 3.4 / 34 + daily / 8 / 20;
      check("Rent: total cost per mile = gas + rental share at 8 hrs", tc.includes(`$${lo.toFixed(2)} to $${hi.toFixed(2)}`), tc);
      const pr = await props();
      check("Rent: rental share per hour = daily / 8", (pr["Rental share per hour"] || "").startsWith(`$${(daily / 8).toFixed(2)}`), pr["Rental share per hour"]);
      // Range entry & manual override
      await sel("MPG entry", "range");
      check("Rent: Average 34 -> Range 34/34", (await val("Low MPG")) === "34" && (await val("High MPG")) === "34");
      await sel("Low MPG", "28");
      check("Rent: manual MPG resets Make, hides row", (await val("Make")) === "" && !(await p.$('[data-testid="rent-row"]')));
      const g = await txt("gas-per-mile");
      check("Rent: range 28-34 gas per mile best 0.10 worst 0.12", g.includes(`$${(3.4 / 34).toFixed(2)} (at 34 mpg`) && g.includes(`$${(3.4 / 28).toFixed(2)} (at 28 mpg`), g);
      await sel("MPG entry", "avg");
      check("Rent: Range 28/34 -> Average 31", (await val("Average MPG")) === "31");
      await sel("Make", "Toyota"); await sel("Model", "Corolla");
      const cy = (await opts("Year")).filter((v) => v);
      await sel("Year", cy[0]);
      check(`Rent: Corolla ${cy[0]} fills its EPA MPG`, Number(await val("Average MPG")) > 0, await val("Average MPG"));
      await sel("MPG entry", "");
      check("Rent: entry '--' shows prompt", ((await txt("rent-prompt")) || "").includes("Enter gas price and MPG"));
    }
  }
  L("page errors:", JSON.stringify(errs));
  L(`TOTAL pass ${pass} fail ${fail}`);
  fs.writeFileSync(SH + "/test-all-log.txt", log.join("\n") + "\n");
  console.log(log.join("\n"));
  await b.close();
})();

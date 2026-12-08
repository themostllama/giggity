const puppeteer = require("puppeteer-core");
const fs = require("fs");
const SH = "/workspace/dgp-car/shots";
fs.mkdirSync(SH, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.setViewport({ width: 420, height: 900, deviceScaleFactor: 2 });
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await p.goto("file://" + __dirname + "/index2.html");
  await sleep(300);
  const log = [];
  const L = (...a) => { log.push(a.join(" ")); };
  let pass = 0, fail = 0;
  const check = (name, cond, detail) => { if (cond) pass++; else fail++; L(cond ? "PASS" : "FAIL", name, detail === undefined ? "" : "-> " + detail); };
  const val = (label) => p.$eval(`[aria-label="${label}"]`, (e) => e.value);
  const has = (label) => p.$(`[aria-label="${label}"]`).then((e) => !!e);
  const dis = (label) => p.$eval(`[aria-label="${label}"]`, (e) => e.disabled);
  const txt = (tid) => p.$eval(`[data-testid="${tid}"]`, (e) => e.innerText).catch(() => null);
  const setRange = (label, v) => p.$eval(`input[aria-label="${label}"]`, (el, v) => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set; set.call(el, String(v)); el.dispatchEvent(new Event("input", { bubbles: true })); }, v);
  const typeInto = async (label, text) => { await p.click(`input[aria-label="${label}"]`, { clickCount: 3 }); await p.keyboard.press("Backspace"); if (text !== "") await p.type(`input[aria-label="${label}"]`, text); };
  const props = () => p.$$eval('[data-testid="props"] tr', (rows) => { const o = {}; rows.forEach((r) => { const t = r.querySelectorAll("td"); o[t[0].innerText] = t[1].innerText; }); return o; });
  const placeholder = (label) => p.$eval(`input[aria-label="${label}"]`, (e) => e.placeholder);
  const shot = async (name, full = true) => { await sleep(150); await p.screenshot({ path: `${SH}/${name}.png`, fullPage: full }); L("SHOT", `${SH}/${name}.png`); };
  const money = (v) => "$" + v.toFixed(2);

  // ---- own mode isolation
  await p.select('select[aria-label="Your car situation"]', "own");
  check("Own mode: Rent/Lease MPG block not rendered", !(await p.$('[data-testid="rent-mpg"]')));
  await p.select('select[aria-label="Your car situation"]', "rent");
  await sleep(100);

  // ---- 1 BEFORE
  check("Before: instruction text present", (await p.evaluate(() => document.body.innerText)).includes("Enter miles per gallon range or select car from menu."));
  check("Before: Low placeholder '--', empty", (await placeholder("Low MPG")) === "--" && (await val("Low MPG")) === "");
  check("Before: High placeholder '--', empty", (await placeholder("High MPG")) === "--" && (await val("High MPG")) === "");
  check("Before: Make shown, unselected ('--')", (await val("Make")) === "" && (await p.$eval('select[aria-label="Make"] option', (o) => o.textContent)) === "--");
  check("Before: Model/Year/Odometer row hidden", !(await p.$('[data-testid="rent-row"]')));
  check("Before: prompt 'Enter MPG or pick a car' shown", ((await txt("rent-prompt")) || "").includes("Enter MPG or pick a car"));
  check("Before: no gas/results fields yet", !(await has("Gas price")));
  await shot("mockup-before");
  await p.setViewport({ width: 1000, height: 900, deviceScaleFactor: 1 }); await shot("mockup-desktop-before"); await p.setViewport({ width: 420, height: 900, deviceScaleFactor: 2 });

  // ---- 2 AFTER MAKE
  await p.select('select[aria-label="Make"]', "Nissan");
  check("After make: row shown", !!(await p.$('[data-testid="rent-row"]')));
  check("After make: Model options only Nissan's", JSON.stringify(await p.$$eval('select[aria-label="Model"] option', (o) => o.map((x) => x.textContent).filter((t) => t !== "--"))) === JSON.stringify(["Altima 2.5 S", "Rogue S", "Sentra S", "Versa S"]), JSON.stringify(await p.$$eval('select[aria-label="Model"] option', (o) => o.map((x) => x.textContent))));
  check("After make: Model '--', Year '--' and disabled", (await val("Model")) === "" && (await val("Year")) === "" && (await dis("Year")));
  check("After make: MPG fields still empty, prompt still shown", (await val("Low MPG")) === "" && (await val("High MPG")) === "" && !!(await p.$('[data-testid="rent-prompt"]')));
  await shot("mockup-after-make");

  // ---- 3 FULL PICK
  await p.select('select[aria-label="Model"]', "Sentra|||S");
  await sleep(100);
  check("Model picked: Year auto-picked 2025 (only year in list)", (await val("Year")) === "2025", await val("Year"));
  check("Auto-fill: Low = Sentra EPA 34", (await val("Low MPG")) === "34", await val("Low MPG"));
  check("Auto-fill: High = Sentra EPA 34", (await val("High MPG")) === "34", await val("High MPG"));
  check("Auto-fill: car fields stay filled", (await val("Make")) === "Nissan" && (await val("Model")) === "Sentra|||S" && (await val("Year")) === "2025");
  check("Active source says car's EPA combined MPG", ((await txt("active-source")) || "").includes("the car's EPA combined MPG, 34 mpg"), await txt("active-source"));
  const epaLine = await p.evaluate(() => document.body.innerText.match(/EPA combined MPG for[^\n]*/)?.[0]);
  check("EPA link line shows fueleconomy.gov id 48500", /id=48500/.test(epaLine || ""), epaLine);
  await typeInto("Odometer (optional)", "37218");
  check("Odometer edit changes nothing else", (await val("Low MPG")) === "34" && (await val("High MPG")) === "34" && (await val("Make")) === "Nissan");
  check("Prompt gone once MPG usable", !(await p.$('[data-testid="rent-prompt"]')));

  // ---- fill the rest so results are live
  await setRange("Gas price", 2.75);
  await setRange("Rental total paid", 239);
  await setRange("Rental days", 7);
  await p.select('select[aria-label="Gig company"]', "flex");
  await p.evaluate(() => { const c = document.querySelector('[aria-label="Hours worked"]'); const el = [...c.children].find((x) => x.textContent.trim() === "8"); el.click(); });
  await sleep(700);
  console.log("SPIN", await p.evaluate(() => { const c = document.querySelector('[aria-label="Hours worked"]'); return [c.scrollTop, [...c.children].map(x=>x.textContent).join(",")]; }));
  await p.select('select[aria-label="Days per week"]', "5");
  await p.select('select[aria-label="Type of pay"]', "avg");
  await typeInto("Average pay per hour ($)", "22");
  await sleep(150);
  const gasLine = () => txt("gas-per-mile");
  const gasProps = async () => { const o = await props(); return { low: o["Gas low per hour"], high: o["Gas high per hour"], total: o["Total per hour"], keep: o["You keep per hour"] }; };
  const expect = (lo, hi, mLo = 20, mHi = 37, gas = 2.75) => ({ best: money(gas / hi), worst: money(gas / lo), gLo: money(mLo * gas / hi), gHi: money(mHi * gas / lo) });
  console.log("NOTSET", (await p.evaluate(()=>document.body.innerText)).match(/.*not set.*/g), await txt("gas-per-mile"), await p.evaluate(()=>[...document.querySelectorAll("[style*=\"font-weight: 700\"]")].map(x=>x.textContent)));
  process.exit(0);
  let e = expect(34, 34);
  let gl = await gasLine(); let gp = await gasProps();
  L("LIVE (car 34/34):", gl, "|", JSON.stringify(gp));
  check("Live gas per mile best/worst at 34/34", gl.includes(`best ${e.best}`) && gl.includes(`worst ${e.worst}`), gl);
  check("Live gas low per hour = 20 mph x gas/34", gp.low.startsWith(e.gLo), `${gp.low} vs ${e.gLo}`);
  check("Live gas high per hour = 37 mph x gas/34", gp.high.startsWith(e.gHi), `${gp.high} vs ${e.gHi}`);
  await shot("mockup-after");
  await p.setViewport({ width: 1000, height: 900, deviceScaleFactor: 1 }); await shot("mockup-desktop-after"); await p.setViewport({ width: 420, height: 900, deviceScaleFactor: 2 });

  // ---- 4 TYPE OVER A CAR PICK
  await typeInto("Low MPG", "28");
  await sleep(150);
  check("Typing in Low: Make reset to '--' but still visible", (await val("Make")) === "" && (await has("Make")));
  check("Typing in Low: Model/Year/Odometer row hidden + cleared", !(await p.$('[data-testid="rent-row"]')));
  check("Typing in Low: typed values 28 / 34 kept", (await val("Low MPG")) === "28" && (await val("High MPG")) === "34", `${await val("Low MPG")}/${await val("High MPG")}`);
  check("Active source now 'your typed range'", ((await txt("active-source")) || "").includes("your typed range, 28 to 34 mpg"), await txt("active-source"));
  e = expect(28, 34); gl = await gasLine(); gp = await gasProps();
  L("LIVE (typed 28/34):", gl, "|", JSON.stringify(gp));
  check("Live: results follow typed 28/34 (best at 34, worst at 28)", gl.includes(`best ${e.best}`) && gl.includes(`worst ${e.worst}`), gl);
  check("Live: gas low per hour changes? (best case 34 unchanged), gas high rises", gp.low.startsWith(e.gLo) && gp.high.startsWith(e.gHi), `${gp.low} / ${gp.high} vs ${e.gLo} / ${e.gHi}`);
  await shot("mockup-typed");

  // live while typing High
  await typeInto("High MPG", "40");
  await sleep(150);
  e = expect(28, 40); gl = await gasLine(); gp = await gasProps();
  L("LIVE (typed 28/40):", gl, "|", JSON.stringify(gp));
  check("Live: High edited to 40 -> best gas/mile uses 40", gl.includes(`best ${e.best}`) && gl.includes(`worst ${e.worst}`), gl);
  check("Live: gas low per hour follows (20 mph x gas/40)", gp.low.startsWith(e.gLo), `${gp.low} vs ${e.gLo}`);

  // only one filled
  await typeInto("Low MPG", "");
  await sleep(150);
  e = expect(40, 40); gl = await gasLine();
  check("Only High filled: used for both", gl.includes(`best ${e.best}`) && gl.includes(`worst ${e.worst}`) && ((await txt("active-source")) || "").includes("used for both"), gl);
  // swapped
  await typeInto("Low MPG", "45"); await typeInto("High MPG", "30");
  await sleep(150);
  e = expect(30, 45); gl = await gasLine();
  check("Low > High: swapped, 30-45 used", gl.includes(`best ${e.best}`) && gl.includes(`worst ${e.worst}`) && ((await txt("active-source")) || "").includes("swapped"), gl);
  // zero never valid
  await typeInto("Low MPG", "0"); await typeInto("High MPG", "0");
  await sleep(150);
  check("0 / 0 is not a valid MPG: prompt returns, results hidden", !!(await p.$('[data-testid="rent-prompt"]')) && !(await has("Gas price")));
  // clear everything
  await typeInto("Low MPG", ""); await typeInto("High MPG", "");
  await sleep(150);
  check("Cleared: fields empty with '--' placeholder", (await val("Low MPG")) === "" && (await val("High MPG")) === "" && (await placeholder("Low MPG")) === "--");
  check("Cleared: prompt shown, Make visible at '--', no row", !!(await p.$('[data-testid="rent-prompt"]')) && (await val("Make")) === "" && !(await p.$('[data-testid="rent-row"]')));

  // ---- 5 pick a make again after typing
  await typeInto("Low MPG", "28"); await typeInto("High MPG", "34");
  await p.select('select[aria-label="Make"]', "Toyota");
  await sleep(150);
  check("Make picked again after typing: row shows, typed 28/34 still drive results", !!(await p.$('[data-testid="rent-row"]')) && (await val("Low MPG")) === "28" && (await val("High MPG")) === "34" && (await gasLine()).includes(`best ${money(2.75 / 34)}`), await gasLine());
  await shot("mockup-make-again");
  await p.select('select[aria-label="Model"]', "Corolla|||LE");
  await sleep(150);
  check("Full pick (Toyota Corolla 2025): auto-fill = EPA 35 in both, overriding typed range", (await val("Low MPG")) === "35" && (await val("High MPG")) === "35" && (await val("Year")) === "2025" && (await val("Make")) === "Toyota", `${await val("Low MPG")}/${await val("High MPG")}`);
  e = expect(35, 35); gl = await gasLine();
  check("Live results follow the car auto-fill (35/35)", gl.includes(`best ${e.best}`) && gl.includes(`worst ${e.worst}`), gl);
  // make cleared back to '--' removes car-filled values
  await p.select('select[aria-label="Make"]', "");
  await sleep(150);
  check("Make back to '--': row hidden, car-filled MPG cleared, prompt returns", !(await p.$('[data-testid="rent-row"]')) && (await val("Low MPG")) === "" && !!(await p.$('[data-testid="rent-prompt"]')));
  // second make with multiple models
  await p.select('select[aria-label="Make"]', "Honda");
  await p.select('select[aria-label="Model"]', "Civic|||LX");
  await sleep(150);
  check("Honda Civic LX auto-fill = EPA 36", (await val("Low MPG")) === "36" && (await val("High MPG")) === "36", `${await val("Low MPG")}/${await val("High MPG")}`);
  await p.select('select[aria-label="Model"]', "Odyssey|||EX-L");
  await sleep(150);
  check("Changing model re-fills: Honda Odyssey = EPA 22", (await val("Low MPG")) === "22" && (await val("High MPG")) === "22", `${await val("Low MPG")}/${await val("High MPG")}`);

  // desktop full shot of typed state
  L("page errors:", JSON.stringify(errs));
  L(`TOTAL pass ${pass} fail ${fail}`);
  fs.writeFileSync("/workspace/dgp-car/shots/test-log.txt", log.join("\n") + "\n");
  console.log(log.join("\n"));
  await b.close();
})();

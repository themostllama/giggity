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
  await p.goto("file://" + __dirname + "/index2.html");
  await sleep(300);
  const log = []; let pass = 0, fail = 0;
  const L = (...a) => log.push(a.join(" "));
  const check = (n, c, d) => { c ? pass++ : fail++; L(c ? "PASS" : "FAIL", n, d === undefined ? "" : "-> " + d); };
  const val = (l) => p.$eval(`[aria-label="${l}"]`, (e) => e.value).catch(() => "(absent)");
  const has = (l) => p.$(`[aria-label="${l}"]`).then((e) => !!e);
  const txt = (t) => p.$eval(`[data-testid="${t}"]`, (e) => e.innerText).catch(() => null);
  const opts = (l) => p.$$eval(`[aria-label="${l}"] option`, (o) => o.map((x) => x.textContent));
  const body = () => p.evaluate(() => document.body.innerText);
  const setRange = async (l, v) => { for (const x of [v + 1, v]) await p.$eval(`input[aria-label="${l}"]`, (el, v) => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set; set.call(el, String(v)); el.dispatchEvent(new Event("input", { bubbles: true })); }, x); };
  const typeInto = async (l, t) => { await p.$eval(`input[aria-label="${l}"]`, (el) => { el.focus(); el.select(); }); await p.keyboard.press("Backspace"); if (t !== "") await p.type(`input[aria-label="${l}"]`, t); await sleep(80); };
  const sel = async (l, v) => { await p.select(`select[aria-label="${l}"]`, v); await sleep(120); };
  const props = () => p.$$eval('[data-testid="props"] tr', (rows) => { const o = {}; rows.forEach((r) => { const t = r.querySelectorAll("td"); o[t[0].innerText] = t[1].innerText; }); return o; });
  const shot = async (n) => { await sleep(150); await p.screenshot({ path: `${SH}/${n}.png`, fullPage: true }); L("SHOT", `${SH}/${n}.png`); };
  const money = (v) => "$" + v.toFixed(2);
  const state = async () => ({ gas: await val("Gas price"), entry: await val("MPG entry"), avg: await val("Average MPG"), low: await val("Low MPG"), high: await val("High MPG"), make: await val("Make"), model: await val("Model"), year: await val("Year"), row: !!(await p.$('[data-testid="rent-row"]')), prompt: await txt("rent-prompt"), src: await txt("active-source"), gpm: await txt("gas-per-mile") });
  const show = async (label) => { const s = await state(); const pr = await props(); L(`[${label}]`, JSON.stringify(s), "| gasLow/hr:", pr["Gas low per hour"], "| gasHigh/hr:", pr["Gas high per hour"]); return { s, pr }; };

  // ============ RENT ============
  await sel("Your car situation", "own");
  check("Own mode: Rent/Lease block not rendered", !(await p.$('[data-testid="rent-mpg"]')));
  await sel("Your car situation", "rent");

  // 1 default
  let { s } = await show("1 default");
  check("1 Default: gas price input present, empty, placeholder '--', hint 'per gallon'", s.gas === "" && (await p.$eval('input[aria-label="Gas price"]', (e) => e.placeholder)) === "--" && (await body()).includes("per gallon"));
  check("1 Default: no gas price slider in Rent/Lease", !(await p.$('input[type=range][aria-label="Gas price"]')));
  check("1 Default: MPG entry '--'", s.entry === "");
  check("1 Default: MPG entry options --, Average, Range", JSON.stringify(await opts("MPG entry")) === JSON.stringify(["--", "Average", "Range"]), JSON.stringify(await opts("MPG entry")));
  check("1 Default: no MPG dropdowns while entry is '--'", !(await has("Average MPG")) && !(await has("Low MPG")));
  check("1 Default: Make shown at '--', no row", s.make === "" && !s.row && (await has("Make")));
  check("1 Default: prompt 'Enter gas price and MPG or pick a car…'", (s.prompt || "").includes("Enter gas price and MPG or pick a car to see your results."), s.prompt);
  check("1 Default: instruction line present", (await body()).includes("Enter miles per gallon range or select car from menu."));
  await shot("dd-before");

  // gas only
  await typeInto("Gas price", "2.75");
  ({ s } = await show("gas 2.75, no MPG"));
  check("Gas 2.75 typed but no MPG: prompt still shown", (s.prompt || "").includes("Enter gas price and MPG"));

  // 2 Average 30
  await sel("MPG entry", "avg");
  check("2 Entry=Average: one 'Average MPG' dropdown, no Low/High", (await has("Average MPG")) && !(await has("Low MPG")));
  const ao = await opts("Average MPG");
  check("2 Average options: '--' + 15..60", ao.length === 47 && ao[0] === "--" && ao[1] === "15" && ao[46] === "60", `${ao.length} options, first ${ao[0]}, ${ao[1]}..${ao[46]}`);
  check("2 Average starts at '--'; prompt still shown (no MPG)", (await val("Average MPG")) === "" && !!(await p.$('[data-testid="rent-prompt"]')));
  await sel("Average MPG", "30");
  await setRange("Rental total paid", 239);
  await setRange("Rental days", 7);
  await sel("Days per week", "5");
  await sel("Gig company", "flex");
  await p.evaluate(() => { const c = document.querySelector('[aria-label="Hours worked"]'); const el = [...c.children].find((x) => x.textContent.trim() === "8"); el.click(); });
  await sleep(700);
  await sel("Type of pay", "avg");
  await typeInto("Average pay per hour ($)", "22");
  let r = await show("2 Average 30, gas 2.75");
  const e1 = { best: money(2.75 / 30), gLo: money(20 * 2.75 / 30), gHi: money(37 * 2.75 / 30) };
  check("2 Prompt gone", !r.s.prompt);
  check("2 Gas per mile best=worst=2.75/30", (r.s.gpm || "").includes(`best ${e1.best}`) && (r.s.gpm || "").includes(`worst ${e1.best}`), r.s.gpm);
  check("2 Gas low per hour = 20 x 2.75/30", (r.pr["Gas low per hour"] || "").startsWith(e1.gLo), `${r.pr["Gas low per hour"]} vs ${e1.gLo}`);
  check("2 Gas high per hour = 37 x 2.75/30", (r.pr["Gas high per hour"] || "").startsWith(e1.gHi), `${r.pr["Gas high per hour"]} vs ${e1.gHi}`);
  check("2 Active source 'your chosen MPG'", (r.s.src || "").includes("your chosen MPG, 30 mpg"), r.s.src);
  await shot("dd-average");

  // gas 3.10
  await typeInto("Gas price", "3.10");
  r = await show("2b gas 3.10, Average 30");
  const e2 = { best: money(3.1 / 30), gLo: money(20 * 3.1 / 30), gHi: money(37 * 3.1 / 30) };
  check("Gas 3.10 updates live: gas per mile 3.10/30", (r.s.gpm || "").includes(`best ${e2.best}`), r.s.gpm);
  check("Gas 3.10 updates gas per hour", (r.pr["Gas low per hour"] || "").startsWith(e2.gLo) && (r.pr["Gas high per hour"] || "").startsWith(e2.gHi), `${r.pr["Gas low per hour"]} / ${r.pr["Gas high per hour"]} vs ${e2.gLo} / ${e2.gHi}`);
  await typeInto("Gas price", "2.75");
  r = await show("2c gas back to 2.75");
  check("Gas back to 2.75 restores earlier numbers", (r.s.gpm || "").includes(`best ${e1.best}`) && (r.pr["Gas low per hour"] || "").startsWith(e1.gLo));

  // 3 switch to Range
  await sel("MPG entry", "range");
  r = await show("3 Range (from Average 30)");
  check("3 Average->Range copies 30 into Low and High", r.s.low === "30" && r.s.high === "30", `${r.s.low}/${r.s.high}`);
  await sel("Low MPG", "28"); await sel("High MPG", "34");
  r = await show("3 Range 28/34");
  const e3 = { best: money(2.75 / 34), worst: money(2.75 / 28), gLo: money(20 * 2.75 / 34), gHi: money(37 * 2.75 / 28) };
  check("3 Gas per mile best 2.75/34, worst 2.75/28", (r.s.gpm || "").includes(`best ${e3.best}`) && (r.s.gpm || "").includes(`worst ${e3.worst}`), r.s.gpm);
  check("3 Gas per hour low/high", (r.pr["Gas low per hour"] || "").startsWith(e3.gLo) && (r.pr["Gas high per hour"] || "").startsWith(e3.gHi), `${r.pr["Gas low per hour"]} / ${r.pr["Gas high per hour"]} vs ${e3.gLo} / ${e3.gHi}`);
  await shot("dd-range");

  // 4 pick car
  await sel("Make", "Nissan");
  check("4 After make: Model/Year/Odometer row shown; MPG still Range 28/34", !!(await p.$('[data-testid="rent-row"]')) && (await val("Low MPG")) === "28");
  await sel("Model", "Sentra|||S");
  await typeInto("Odometer (optional)", "37218");
  r = await show("4 Sentra picked");
  check("4 Full pick: Range auto-fills 34/34 (EPA Sentra)", r.s.low === "34" && r.s.high === "34", `${r.s.low}/${r.s.high}`);
  check("4 Car fields kept: Nissan / Sentra S / 2025, odo 37218", r.s.make === "Nissan" && r.s.model === "Sentra|||S" && r.s.year === "2025" && (await val("Odometer (optional)")) === "37218");
  check("4 Gas price unchanged by car pick (2.75)", r.s.gas === "2.75");
  const e4 = { best: money(2.75 / 34), gLo: money(20 * 2.75 / 34), gHi: money(37 * 2.75 / 34) };
  check("4 Live results at 34/34", (r.s.gpm || "").includes(`best ${e4.best}`) && (r.s.gpm || "").includes(`worst ${e4.best}`) && (r.pr["Gas high per hour"] || "").startsWith(e4.gHi), `${r.s.gpm} | ${r.pr["Gas high per hour"]}`);
  check("4 Active source 'the car's EPA combined MPG'", (r.s.src || "").includes("the car's EPA combined MPG, 34 mpg"), r.s.src);
  await shot("dd-car");

  // gas typing doesn't reset car
  await typeInto("Gas price", "3.10");
  r = await show("4b gas 3.10 with car picked");
  check("Typing gas price does NOT reset car fields", r.s.make === "Nissan" && r.s.year === "2025" && r.s.row);
  const e4b = money(3.1 / 34);
  check("Gas 3.10 with 34/34 -> gas per mile 3.10/34", (r.s.gpm || "").includes(`best ${e4b}`), r.s.gpm);
  await typeInto("Gas price", "2.75");

  // 5 change High
  await sel("High MPG", "40");
  r = await show("5 High changed to 40");
  check("5 Changing High resets Make to '--' (still visible) and hides row", r.s.make === "" && !r.s.row && (await has("Make")));
  check("5 Low stays 34, High 40; source 'your chosen MPG'", r.s.low === "34" && r.s.high === "40" && (r.s.src || "").includes("your chosen MPG, 34 to 40"), r.s.src);

  // 6 Range -> Average midpoint
  await sel("Low MPG", "28"); await sel("High MPG", "35");
  await sel("MPG entry", "avg");
  r = await show("6 Range 28/35 -> Average");
  check("6 Midpoint of 28 and 35 = 31.5, rounds to 32", r.s.avg === "32", r.s.avg);
  await sel("MPG entry", "range");
  r = await show("6b back to Range");
  check("6b Average 32 -> Range copies 32/32", r.s.low === "32" && r.s.high === "32", `${r.s.low}/${r.s.high}`);
  await sel("Low MPG", "28"); await sel("High MPG", "34");
  await sel("MPG entry", "avg");
  r = await show("6c Range 28/34 -> Average");
  check("6c Midpoint 31", r.s.avg === "31", r.s.avg);

  // 7 entry back to '--'
  await sel("MPG entry", "");
  r = await show("7 entry '--'");
  check("7 Entry '--': no MPG dropdowns, prompt shown, results hidden", !(await has("Average MPG")) && !(await has("Low MPG")) && (r.s.prompt || "").includes("Enter gas price and MPG") && !(await p.$('[data-testid="gas-per-mile"]')), r.s.prompt);
  check("7 Gas price field still shown with 2.75", r.s.gas === "2.75");

  // extra: car pick with entry '--' -> Average
  await sel("Make", "Toyota"); await sel("Model", "Corolla|||LE");
  r = await show("extra: entry '--', pick Toyota Corolla");
  check("Car pick while entry '--' switches to Average with EPA 35", r.s.entry === "avg" && r.s.avg === "35", `${r.s.entry}/${r.s.avg}`);
  await sel("MPG entry", "range");
  r = await show("extra: switch to Range with car");
  check("Entry change alone keeps car (Toyota, row shown)", r.s.make === "Toyota" && r.s.row && r.s.low === "35");
  // single / swapped
  await sel("Low MPG", "");
  r = await show("extra: only High 35");
  check("Only High set: used for both", (r.s.src || "").includes("Only one MPG is set"), r.s.src);
  await sel("Low MPG", "45"); await sel("High MPG", "30");
  r = await show("extra: Low 45 High 30");
  check("Low > High: swapped with note; best at 45, worst at 30", (r.s.src || "").includes("swapped") && (r.s.gpm || "").includes(`best ${money(2.75 / 45)}`) && (r.s.gpm || "").includes(`worst ${money(2.75 / 30)}`), `${r.s.src} | ${r.s.gpm}`);
  // gas invalid
  await typeInto("Gas price", "0");
  r = await show("extra: gas 0");
  check("Gas 0 invalid: prompt shown", (r.s.prompt || "").includes("Enter gas price and MPG"));

  // ============ OWN ============
  await sel("Your car situation", "own");
  check("Own: no Rent gas/MPG block", !(await p.$('[data-testid="rent-mpg"]')));
  check("Own: gas price slider still present", !!(await p.$('input[type=range][aria-label="Gas price"]')));
  const ownOpts = await opts("Your car");
  for (const [name, re] of [["2025 Sentra", /Sentra/], ["2024 Camry gas", /Camry \(gas\)/], ["2025 Corolla Cross", /Corolla Cross/], ["2024 Forte", /Forte/]]) {
    const o = ownOpts.find((x) => re.test(x));
    const ov = await p.$$eval('select[aria-label="Your car"] option', (os, t) => (os.find((x) => x.textContent === t) || {}).value, o);
    await sel("Your car", ov);
    await typeInto("Current odometer mileage (optional)", "12000");
    await sleep(200);
    const b1 = await body();
    const est1 = (b1.match(/Published average[^\n]*\n[^\n]*\n[^\n]*\n[^\n]*/g) || []).join(" | ").slice(0, 300);
    const adjLine = await p.$$eval('[data-testid="props"] tr', (rows) => rows.map((r) => [...r.querySelectorAll("td")].map((t) => t.innerText).join(": ")).filter((t) => /Published|Adjusted/.test(t)));
    const expl = (b1.match(/Only maintenance[^\n]*|Generic adjustment[^\n]*/g) || [""])[0];
    await typeInto("Current odometer mileage (optional)", "150000");
    await sleep(200);
    const adjLine2 = await p.$$eval('[data-testid="props"] tr', (rows) => rows.map((r) => [...r.querySelectorAll("td")].map((t) => t.innerText).join(": ")).filter((t) => /Published|Adjusted/.test(t)));
    const odoNote = (await body()).includes("not used in the maintenance math");
    L(`OWN ${name} (${o}): odo 12000 ->`, JSON.stringify(adjLine), "| odo 150000 ->", JSON.stringify(adjLine2));
    L(`   explanation: ${expl}`);
    check(`Own ${name}: changing odometer 12000 -> 150000 doesn't change estimate`, JSON.stringify(adjLine) === JSON.stringify(adjLine2) && adjLine.length > 0);
    check(`Own ${name}: odometer optional note shown, label '(optional)'`, odoNote && (await has("Current odometer mileage (optional)")));
    await p.screenshot({ path: `${SH}/own-${name.replace(/[^0-9a-z]+/gi, "-").toLowerCase()}.png`, fullPage: true });
  }
  L("page errors:", JSON.stringify(errs));
  L(`TOTAL pass ${pass} fail ${fail}`);
  fs.writeFileSync(`${SH}/test-dd-log.txt`, log.join("\n") + "\n");
  console.log(log.join("\n"));
  await b.close();
})();

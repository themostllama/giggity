import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// The flowcharts are no longer on the Page (spec notes only): parse the mermaid in SPEC-FLOWS.md.
type FlowNode = { id: string; label: string; role: "pick" | "input" | "derived" | "promo"; kind?: string };
type FlowEdge = { from: string; to: string; label?: string };
function specFlow(section: string): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const md = readFileSync(new URL("../SPEC-FLOWS.md", import.meta.url), "utf8");
  const body = md.split("## " + section)[1].split("```mermaid")[1].split("```")[0];
  const nodes: FlowNode[] = []; const edges: FlowEdge[] = [];
  for (const line of body.split("\n")) {
    let m = line.match(/^\s+(\w+)(\[|\{)"(.*)"(\]|\})\s*$/);
    if (m) { const promo = m[3].startsWith("★ "); nodes.push({ id: m[1], label: promo ? m[3].slice(2) : m[3], role: promo ? "promo" : "input", kind: m[2] === "{" ? "decision" : "box" }); continue; }
    m = line.match(/^\s+(\w+) -->\|?([^|>]*)\|? (\w+)\s*$/);
    if (m) edges.push({ from: m[1], to: m[3], ...(m[2] ? { label: m[2].trim() } : {}) });
  }
  return { nodes, edges };
}
const FLOW = { own: specFlow("How the numbers connect: Own or Finance"), rent: specFlow("How the numbers connect: Rent or Lease") };
const DONE_FLOW = specFlow("Done with gig");

import * as L from "../giggity-logic.ts";

// Test fixture only (the Page itself starts with no runs).
const SAMPLE_RUNS: L.RunAvg[] = [
  { type: "Roadie", runs: 12, avgMin: 48, mileRuns: 0, avgMiles: 0 },
  { type: "DoorDash", runs: 30, avgMin: 26, mileRuns: 0, avgMiles: 0 },
];
const close = (a: number | null, b: number, eps = 1e-9) => assert.ok(a !== null && Math.abs(a - b) < eps, `${a} != ${b}`);

test("1a own: m = YourMechanic odometer bracket, plain steps; no blank-odometer fallback", () => {
  // Hertz Sentra at 37,218 mi → 0–50k → 7.2¢
  close(L.maintPerMile(37218), 0.072);
  // boundaries belong to the lower bracket
  close(L.maintPerMile(49999), 0.072);
  close(L.maintPerMile(50000), 0.072);
  close(L.maintPerMile(50001), 0.138);
  close(L.maintPerMile(100000), 0.138);
  close(L.maintPerMile(100001), 0.17);
  close(L.maintPerMile(150000), 0.17);
  close(L.maintPerMile(150001), 0.196);
  close(L.maintPerMile(240000), 0.196);
  // no blank-odometer fallback: a missing or partial reading gives no bracket and m = 0 (the UI requires an accepted reading)
  assert.equal(L.maintBracket(L.odometerFromDigits(["", "", "", "", "", ""]).value), null);
  assert.equal(L.maintPerMile(L.odometerFromDigits(["", "", "", "", "", ""]).value), 0);
  assert.equal(L.maintPerMile(L.odometerFromDigits(["1", "2", "", "", "", ""]).value), 0);
  assert.equal(L.maintPerMile(NaN), 0);
  // matches the source: 25k-band costs combined into 50k brackets
  close(L.maintPerMile(10000), (1400 + 2200) / 50000);
  close(L.maintPerMile(60000), (3000 + 3900) / 50000);
  close(L.maintPerMile(120000), (4100 + 4400) / 50000);
  close(L.maintPerMile(180000), (4800 + 5000) / 50000);
  assert.equal(L.maintBracket(37218)!.label, "0–50k mi");
});

test("no Edmunds, CarEdge, fleet curve or annual-mileage assumption in the maintenance code path", async () => {
  const { readFileSync } = await import("node:fs");
  const src = readFileSync(new URL("../app.canvas.tsx", import.meta.url), "utf8");
  for (const k of ["MILES_PER_YEAR", "fleetCurve", "ageMileageFactor", "CAREDGE_CURVES", "caredgeAgeFactor", "calendarCarYear", "AAA_MAINT_PER_MILE", "MR_SHARE", "EDMUNDS_MILES"]) {
    assert.ok(!(k in L), `${k} removed`);
  }
  assert.doesNotMatch(src, /MILES_PER_YEAR|milesAge|15,000 miles a year|miles a year|ageMileageFactor|fleetCurve|caredgeAgeFactor|CAREDGE_CURVES|AAA_MAINT_PER_MILE|MR_SHARE/);
  const logic = src.split("// ==== GIGGITY LOGIC START ====")[1].split("// ==== GIGGITY LOGIC END ====")[0];
  const fn = logic.slice(logic.indexOf("function maintPerMile("), logic.indexOf("\n}", logic.indexOf("function maintPerMile(")));
  assert.doesNotMatch(fn, /tco5|fuel5|year/i, "maintPerMile uses only the odometer");
});

test("1b own: c = m + g where g = $g ÷ mpg", () => {
  const g = L.gasPerMile(3.09, 34);
  close(g, 3.09 / 34);
  close(L.costPerMile(0.331841, g), 0.331841 + 3.09 / 34);
  assert.equal(L.gasPerMile(3.09, 0), 0);
});

test("1c own: rolling average updates when a run completes", () => {
  const next = L.addRun(SAMPLE_RUNS, "Roadie", 60); // 12 runs at 48 → 13 runs
  close(L.avgMinutesFor(next, "Roadie"), (48 * 12 + 60) / 13);
  assert.equal(next.find((r) => r.type === "Roadie")!.runs, 13);
  assert.equal(L.avgMinutesFor(SAMPLE_RUNS, "Roadie"), 48, "input list not mutated");
  assert.equal(L.avgMinutesFor(L.addRun(next, "Shipt", 30), "Shipt"), 30);
});

test("2a rent: gas price parses with or without $ and /gallon", () => {
  for (const s of ["3.09", "$3.09", "3.09/gallon", "$3.09 /gallon", " $3.09/gal ", "3.09 gallon"]) close(L.parseNum(s), 3.09);
  assert.equal(L.parseNum(""), 0);
  assert.equal(L.parseNum("abc"), 0);
  assert.equal(L.parseNum("37,218"), 37218);
});

test("2b rent: months, weeks, days convert to r (month = 30, week = 7)", () => {
  assert.equal(L.rentalDays(1, 0, 0), 30);
  assert.equal(L.rentalDays(0, 1, 0), 7);
  assert.equal(L.rentalDays(1, 1, 2), 39);
  close(L.rentPerDay(239.46, L.rentalDays(0, 1, 0)), 239.46 / 7);
  close(L.rentPerDay(900, L.rentalDays(1, 0, 0)), 30);
  assert.equal(L.rentPerDay(239.46, 0), 0);
});

test("3 per-hour overhead includes gas and equals the weekly version", () => {
  const r = 239.46 / 7, g = 3.09 / 34, mpd = 150, h = 8, daysWorked = 5;
  const o = L.overheadPerHour(r, g, mpd, h);
  close(o, (r + g * mpd) / h);
  assert.ok(o > r / h, "gas is included");
  close(L.overheadPerHourWeekly(r * daysWorked, g, mpd * daysWorked, h * daysWorked), o);
  // own: vehicle cost per day = m × miles per day, so o = c × miles ÷ h
  const m = 0.331841, vOwn = L.vehicleCostPerDay("own", r, m, mpd);
  close(vOwn, m * mpd);
  close(L.overheadPerHour(vOwn, g, mpd, h), L.costPerMile(m, g) * mpd / h);
  close(L.overheadPerHourWeekly(vOwn * daysWorked, g, mpd * daysWorked, h * daysWorked), L.overheadPerHour(vOwn, g, mpd, h));
  assert.equal(L.vehicleCostPerDay("rent", r, m, mpd), r);
  // h from typed weekly hours
  assert.equal(L.hoursPerDay(0, 5, 40), 8);
  assert.equal(L.hoursPerDay(0, 0, 42), 6);
  assert.equal(L.weeklyHours(8, 5), 40);
});

test("4 per-mile pay = payout ÷ miles − g, standalone", () => {
  const g = 3.09 / 34;
  close(L.perMilePay(25, 12, g), 25 / 12 - g);
  assert.equal(L.perMilePay(25, 0, g), null);
  close(L.perHourPay(25, 45, 5), 25 / 0.75 - 5);
});

test("5 separation: r, m, h, w don't move per-mile pay; g moves both", () => {
  const payout = 25, miles = 12, minutes = 45, mpd = 150;
  const run = (o: { r: number; m: number; h: number; w: number; g: number; branch: "own" | "rent" }) => {
    const hh = o.h > 0 ? o.h : L.hoursPerDay(0, 5, o.w);
    const oo = L.overheadPerHour(L.vehicleCostPerDay(o.branch, o.r, o.m, mpd), o.g, mpd, hh);
    return { pm: L.perMilePay(payout, miles, o.g)!, ph: L.perHourPay(payout, minutes, oo)! };
  };
  for (const branch of ["own", "rent"] as const) {
    const base = { r: 34.2, m: 0.33, h: 8, w: 0, g: 0.09, branch };
    const b = run(base);
    for (const change of [{ r: 50 }, { m: 0.5 }, { h: 10 }, { h: 0, w: 55 }]) {
      const x = run({ ...base, ...change });
      assert.equal(x.pm, b.pm, `per-mile unchanged by ${JSON.stringify(change)}`);
    }
    const ch = run({ ...base, g: 0.12 });
    assert.notEqual(ch.pm, b.pm);
    assert.notEqual(ch.ph, b.ph);
  }
});

test("6 photo loop: activate, done list, close-out, stale skip, auto-start", () => {
  let s = L.loopReduce(L.LOOP_START, { kind: "activate", gig: "A", type: "Roadie", now: 1000, odo: 37218 });
  assert.equal(s.timers.length, 1);
  assert.equal(s.timers[0].status, "open");
  assert.equal(s.timers[0].startedAt, 1000);
  s = L.loopReduce(s, { kind: "activate", gig: "B", type: "DoorDash", now: 2000, odo: 37230 });
  assert.deepEqual(L.doneList(s), [], "nothing listed before a pickup meetup");
  s = L.loopReduce(s, { kind: "met", id: 2 });
  assert.deepEqual(L.doneList(s).map((t) => t.gig), ["B"], "only met-at-pickup open timers");
  assert.equal(L.loopReduce(s, { kind: "pick", id: 1 }).pickId, null, "cannot pick a gig not met at pickup");
  s = L.loopReduce(s, { kind: "pick", id: 2 });
  assert.equal(s.pickId, 2, "picking prompts close-out photo");
  s = L.loopReduce(s, { kind: "closePhoto", now: 5000, odo: 37236 });
  const b = s.timers.find((t) => t.id === 2)!;
  assert.equal(b.status, "closed"); assert.equal(b.endOdo, 37236); assert.equal(b.closedAt, 5000);
  assert.equal(b.miles, 6, "gig miles = closing − starting odometer");
  assert.equal(L.photoPairs(s).length, 1);
  // A is stale (Done skipped). Next gig: one new timer only, A goes stale.
  const before = s.timers.length;
  s = L.loopReduce(s, { kind: "nextGig", gig: "C", type: "Favor", now: 9000 });
  assert.equal(s.timers.length, before + 1, "no extra timer for the skipped gig");
  assert.equal(s.timers.find((t) => t.id === 1)!.status, "stale");
  const c = s.timers[s.timers.length - 1];
  assert.equal(c.gig, "C"); assert.equal(c.status, "open"); assert.equal(c.startedAt, 9000);
  assert.equal(L.doneList(s).length, 0);
});

test("7 ad-free reward: one completed odometer pair gives ad-free until the end of the calendar day", () => {
  const t0 = new Date(2026, 11, 8, 10, 30, 0).getTime();
  const midnight = new Date(2026, 11, 9, 0, 0, 0).getTime();
  let s = L.loopReduce(L.LOOP_START, { kind: "activate", gig: "A", type: "Roadie", now: t0, odo: 37218 });
  assert.equal(s.adFreeUntil, null, "start photo alone doesn't count");
  s = L.loopReduce(s, { kind: "met", id: 1 });
  s = L.loopReduce(s, { kind: "pick", id: 1 });
  const bad = L.loopReduce(s, { kind: "closePhoto", now: t0 + 60_000, odo: 37200 });
  assert.equal(bad.adFreeUntil, null, "rejected lower reading doesn't count");
  s = L.loopReduce(bad, { kind: "closePhoto", now: t0 + 120_000, odo: 37230 });
  assert.equal(s.timers[0].miles, 12);
  assert.equal(s.adFreeUntil, midnight, "pair gives ad-free until local midnight");
  assert.equal(L.isAdFree(s.adFreeUntil, midnight - 1), true);
  assert.equal(L.isAdFree(s.adFreeUntil, midnight), false);
  assert.equal(L.endOfDay(new Date(2026, 11, 31, 23, 59).getTime()), new Date(2027, 0, 1).getTime(), "month rollover");
  // A closing reading with no starting reading is not a pair.
  let n = L.loopReduce(L.LOOP_START, { kind: "nextGig", gig: "B", type: "Favor", now: t0 });
  n = L.loopReduce(n, { kind: "met", id: 1 });
  n = L.loopReduce(n, { kind: "pick", id: 1 });
  n = L.loopReduce(n, { kind: "closePhoto", now: t0, odo: 100 });
  assert.equal(n.adFreeUntil, null, "no start reading, no pair");
});

test("Activate notice text is exact; no 2-hour or 2:00:00 wording remains", async () => {
  assert.equal(L.ACTIVATE_NOTICE, "Snap your odometer at the start and end of a gig to remove ads for the day. You only need to do it once per day. Doing it more often improves the accuracy of your numbers over time.");
  const { readFileSync } = await import("node:fs");
  const src = readFileSync(new URL("../app.canvas.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(src, /2 hours/i);
  assert.doesNotMatch(src, /2:00:00/);
  assert.doesNotMatch(src, /countdown/i);
  assert.match(src, /Ad-free today/);
  assert.match(src, /<p data-activate-notice="" style=\{small\}>\{ACTIVATE_NOTICE\}<\/p>/);
});

test("8 disclaimer text is exact", () => {
  assert.equal(L.DISCLAIMER_INTRO, "These apply only to the per-hour cost estimate, which becomes overhead in the main equation.");
  assert.deepEqual(L.DISCLAIMER_LINES, [
    "Assumes a full-time job",
    "No maintenance costs",
    "Personal use of the car not counted",
    "Gig and delivery driving use",
    "Working exactly the hours entered (more hours = lower overhead per hour)",
  ]);
  assert.equal(L.DISCLAIMER_FOOTER, "This hourly rate undersells by an amount that can't be measured, since upkeep is covered in the daily rental number.");
});

test("9 rent flow has no edge from make/model/odometer to total cost", () => {
  const car = FLOW.rent.nodes.find((n) => n.label.toLowerCase().includes("odometer"))!;
  const cost = FLOW.rent.nodes.find((n) => n.label.toLowerCase().includes("total cost"))!;
  assert.ok(car && cost);
  assert.ok(!FLOW.rent.edges.some((e) => e.from === car.id && e.to === cost.id), "no direct edge");
  // nor any path from car to cost
  const reach = new Set([car.id]); let grew = true;
  while (grew) { grew = false; for (const e of FLOW.rent.edges) if (reach.has(e.from) && !reach.has(e.to)) { reach.add(e.to); grew = true; } }
  assert.ok(!reach.has(cost.id), "no path");
  for (const b of ["own", "rent"] as const) for (const e of FLOW[b].edges) {
    assert.ok(FLOW[b].nodes.some((n) => n.id === e.from) && FLOW[b].nodes.some((n) => n.id === e.to), `${b} edge ${e.from}->${e.to} valid`);
  }
  assert.ok(!FLOW.own.nodes.some((n) => /total cost|payment/i.test(n.label)), "own has no total cost or car payment");
});

test("no mention of insurance anywhere in the page source", async () => {
  const { readFileSync } = await import("node:fs");
  assert.ok(!/insurance/i.test(readFileSync(new URL("../app.canvas.tsx", import.meta.url), "utf8")));
});

test("odometer: miles = end − start; lower closing reading is rejected; feeds rolling average miles", () => {
  assert.equal(L.gigMilesFromOdo(37218, 37230), 12);
  assert.equal(L.gigMilesFromOdo(37218, 37218), 0);
  assert.equal(L.gigMilesFromOdo(37218, 37200), null);
  assert.equal(L.gigMilesFromOdo(null, 37230), null);
  let s = L.loopReduce(L.LOOP_START, { kind: "activate", gig: "A", type: "Roadie", now: 1000, odo: 37218 });
  assert.equal(s.timers[0].startOdo, 37218, "Activate records the starting odometer");
  s = L.loopReduce(s, { kind: "met", id: 1 });
  s = L.loopReduce(s, { kind: "pick", id: 1 });
  const bad = L.loopReduce(s, { kind: "closePhoto", now: 2000, odo: 37200 });
  assert.equal(bad.timers[0].status, "open", "lower reading rejected");
  assert.match(bad.closeError ?? "", /lower than the starting/);
  assert.equal(L.loopReduce(s, { kind: "closePhoto", now: 2000, odo: null }).timers[0].status, "open", "missing reading rejected");
  s = L.loopReduce(bad, { kind: "closePhoto", now: 3000, odo: 37230 });
  assert.equal(s.closeError, null);
  assert.equal(s.timers[0].status, "closed");
  assert.equal(s.timers[0].miles, 12);
  // rolling average: minutes and odometer miles per job type
  const r1 = L.addRun(SAMPLE_RUNS, "Roadie", 52, s.timers[0].miles);
  const r2 = L.addRun(r1, "Roadie", 40, 8);
  const roadie = r2.find((r) => r.type === "Roadie")!;
  assert.equal(roadie.runs, 14);
  assert.equal(roadie.mileRuns, 2);
  assert.ok(Math.abs(roadie.avgMiles - 10) < 1e-9);
  const noOdo = L.addRun(SAMPLE_RUNS, "Roadie", 52, null).find((r) => r.type === "Roadie")!;
  assert.equal(noOdo.runs, 13); assert.equal(noOdo.mileRuns, 0);
});

test("nothing in the source mentions a tank or gas-level photo", async () => {
  const { readFileSync } = await import("node:fs");
  const src = readFileSync(new URL("../app.canvas.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(src, /tank/i);
  assert.doesNotMatch(src, /gas[- ]level/i);
  assert.doesNotMatch(src, /gas photo/i);
  assert.doesNotMatch(src, /fuel gauge/i);
  assert.match(src, /Snap odometer photo/);
  assert.match(src, /Snap closing odometer photo/);
});

test("vehicle dropdowns: makes, models by make, years by make and model", () => {
  const makes = L.carMakes();
  assert.ok(makes.includes("Nissan") && makes.includes("Toyota") && makes.includes("Honda"));
  assert.deepEqual([...makes].sort(), makes);
  const nm = L.carModels("Nissan");
  assert.ok(nm.includes("Sentra") && !nm.includes("Civic"));
  assert.deepEqual(L.carYears("Nissan", "Sentra"), ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016"]);
  assert.deepEqual(L.carYears("Honda", "Civic"), ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016"]);
});

test("every gas car in the table has mpg; full-data cars have the Edmunds numbers, MPG-only cars have none", () => {
  assert.ok(L.SAMPLE_CARS.length >= 43, `cars: ${L.SAMPLE_CARS.length}`);
  const keys = new Set<string>();
  for (const car of L.SAMPLE_CARS) {
    const k = `${car.year} ${car.make} ${car.model}`;
    assert.ok(!keys.has(k), `duplicate ${k}`); keys.add(k);
    assert.ok(car.mpg > 0, `${k} mpg`);
    if (car.tco5 !== null || car.fuel5 !== null) assert.ok((car.tco5 ?? 0) > 0 && (car.fuel5 ?? 0) > 0 && (car.tco5 ?? 0) > (car.fuel5 ?? 0), `${k} Edmunds`);
    assert.ok(L.maintPerMile(37218) > 0, `${k} m`);
    assert.ok(L.carYears(car.make, car.model).includes(String(car.year)));
  }
  for (const [y, mk, md] of [[2025, "Nissan", "Sentra"], [2025, "Toyota", "Corolla"], [2025, "Toyota", "Camry (hybrid)"], [2025, "Honda", "Civic"], [2020, "Honda", "Civic"], [2020, "Toyota", "Corolla"]] as const) {
    assert.ok(L.findCar(y, mk, md), `${y} ${mk} ${md}`);
  }
});

test("promotions: gas discount lowers g, per-mile and o; 0 changes nothing", () => {
  const mpg = 34, m = 0.331841, mpd = 150, h = 8, r = 239.46 / 7;
  assert.ok(Math.abs(L.effectiveGasPrice(3.09, 10) - 2.99) < 1e-12);
  assert.equal(L.effectiveGasPrice(3.09, 0), 3.09);
  assert.equal(L.effectiveGasPrice(3.09, 400), 0, "never below 0");
  assert.equal(L.effectiveGasPrice(0, 10), 0);
  const g0 = L.gasPerMile(L.effectiveGasPrice(3.09, 0), mpg);
  const g1 = L.gasPerMile(L.effectiveGasPrice(3.09, 10), mpg);
  assert.ok(g1 < g0, "discount lowers g");
  assert.ok(L.perMilePay(25, 12, g1)! > L.perMilePay(25, 12, g0)!, "lower g raises per-mile pay (lowers gas cost)");
  for (const branch of ["own", "rent"] as const) {
    const o0 = L.overheadPerHour(L.vehicleCostPerDay(branch, r, m, mpd), g0, mpd, h);
    const o1 = L.overheadPerHour(L.vehicleCostPerDay(branch, r, m, mpd), g1, mpd, h);
    assert.ok(o1 < o0, `${branch}: discount lowers o`);
  }
  assert.ok(L.costPerMile(m, g1) < L.costPerMile(m, g0), "discount lowers c");
});

test("promotions: promo or bonus raises both readouts; 0 changes nothing", () => {
  const g = 3.09 / 34, o = 6;
  assert.equal(L.payoutWithPromo(25, 0), 25);
  assert.equal(L.payoutWithPromo(25, 5), 30);
  assert.equal(L.perMilePay(L.payoutWithPromo(25, 0), 12, g), L.perMilePay(25, 12, g));
  assert.equal(L.perHourPay(L.payoutWithPromo(25, 0), 45, o), L.perHourPay(25, 45, o));
  assert.ok(L.perMilePay(L.payoutWithPromo(25, 5), 12, g)! > L.perMilePay(25, 12, g)!);
  assert.ok(L.perHourPay(L.payoutWithPromo(25, 5), 45, o)! > L.perHourPay(25, 45, o)!);
  assert.ok(Math.abs(L.perHourPay(30, 45, o)! - L.perHourPay(25, 45, o)! - 5 / 0.75) < 1e-9);
});

test("promotions: both flowcharts have promo input boxes wired to $g and to payout", () => {
  for (const b of ["own", "rent"] as const) {
    const f = FLOW[b];
    const disc = f.nodes.find((n) => n.id === "disc")!;
    const promo = f.nodes.find((n) => n.id === "promo")!;
    assert.equal(disc.role, "promo"); assert.equal(promo.role, "promo");
    assert.ok(f.edges.some((e) => e.from === "disc" && e.to === "gas"), `${b}: discount -> $g`);
    assert.ok(f.edges.some((e) => e.from === "promo" && e.to === "payout"), `${b}: promo -> payout`);
    assert.ok(f.edges.some((e) => e.from === "payout" && e.to === "offer"), `${b}: payout -> readouts`);
  }
});

test("expanded makes: every commonly sold US make is listed, gas and electric together", () => {
  const makes = L.carMakes();
  for (const mk of ["Acura", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler", "Dodge", "Fiat", "Ford", "Genesis", "GMC", "Honda", "Hyundai", "Infiniti", "Jaguar", "Jeep", "Kia", "Land Rover", "Lexus", "Lincoln", "Mazda", "Mercedes-Benz", "MINI", "Mitsubishi", "Nissan", "Porsche", "Ram", "Subaru", "Tesla", "Toyota", "Volkswagen", "Volvo", "Rivian", "Lucid", "Polestar"]) {
    assert.ok(makes.includes(mk), `make ${mk}`);
  }
  assert.ok(L.SAMPLE_CARS.length > 3000, `gas rows ${L.SAMPLE_CARS.length}`);
  assert.ok(L.EV_CARS.length > 300, `ev rows ${L.EV_CARS.length}`);
  const full = L.SAMPLE_CARS.filter((c) => c.tco5 !== null && c.fuel5 !== null);
  assert.equal(full.length, 43, "43 full-data cars");
});

test("EVs: EPA kWh/mile present; no EV or plug-in in the gas table", () => {
  for (const e of L.EV_CARS) assert.ok(e.kwhPerMile > 0.1 && e.kwhPerMile < 1, `${e.year} ${e.make} ${e.model} kwh`);
  for (const mk of [["Tesla", "Model 3"], ["Tesla", "Model Y"], ["Chevrolet", "Bolt EV"], ["Nissan", "Leaf"], ["Hyundai", "Ioniq 5"], ["Hyundai", "Ioniq 6"], ["Kia", "EV6"]] as const) {
    assert.ok(L.EV_CARS.some((e) => e.make === mk[0] && e.model === mk[1]), `${mk.join(" ")}`);
    assert.ok(L.carModels(mk[0]).includes(mk[1]), `${mk.join(" ")} in model list`);
  }
  const tesla = L.findCatalogCar(2025, "tesla", "model 3")!;
  assert.ok(tesla.electric); assert.equal(tesla.kwhPerMile, 0.2464);
  assert.equal(L.findCatalogCar(2025, "Nissan", "Sentra")!.electric, false);
  const keys = new Set(L.CAR_CATALOG.map((c) => `${c.year}|${c.make}|${c.model}`));
  assert.equal(keys.size, L.CAR_CATALOG.length, "no duplicate make/model/year across gas and EV");
});

test("electric g = ¢/kWh ÷ 100 × kWh/mile: 15¢ × 0.25 = 3.75¢/mi", () => {
  const g = L.electricPerMile(15, 0.25);
  close(g, 0.0375);
  assert.equal(L.electricPerMile(0, 0.25), 0);
  // flows into c = m + g and per-mile pay
  close(L.costPerMile(0.3, g), 0.3375);
  close(L.perMilePay(25, 12, g)!, 25 / 12 - 0.0375);
});

test("odometer six digits: only a full entry counts; a full reading sets the YourMechanic bracket", () => {
  assert.deepEqual(L.odometerFromDigits(["", "", "", "", "", ""]), { value: 0, state: "empty" });
  assert.deepEqual(L.odometerFromDigits(["0", "3", "7", "2", "1", "8"]), { value: 37218, state: "full" });
  const partial = L.odometerFromDigits(["1", "5", "0", "", "", ""]);
  assert.equal(partial.state, "partial");
  assert.equal(L.maintPerMile(partial.value), 0); // partial is ignored: no bracket, no fallback
  const full = L.odometerFromDigits(["1", "5", "0", "0", "0", "0"]);
  close(L.maintPerMile(full.value), 0.17); // 150,000 → 100–150k bracket
});

test("job time priority: app time > rolling average > estimate; source label", () => {
  let r = L.chooseJobMinutes(30, 48, 12, "Roadie");
  assert.deepEqual(r, { minutes: 30, source: "app time" });
  r = L.chooseJobMinutes(0, 48, 12, "Roadie");
  assert.deepEqual(r, { minutes: 48, source: "your average" });
  r = L.chooseJobMinutes(0, 0, 12, "Roadie");
  assert.equal(r.source, "estimate");
  close(r.minutes, (12 / 25) * 60 + 15);
  close(L.guessMinutes(10, "DoorDash"), (10 / 25) * 60 + 8, 1e-9);
  close(L.guessMinutes(10, "Favor"), (10 / 25) * 60 + 25, 1e-9);
  assert.equal(L.GUESS_AVG_SPEED_MPH, 25);
  // per-hour uses the chosen minutes
  const o = 6;
  close(L.perHourPay(25, L.chooseJobMinutes(30, 48, 12, "Roadie").minutes, o)!, 25 / 0.5 - o);
  close(L.perHourPay(25, L.chooseJobMinutes(0, 48, 12, "Roadie").minutes, o)!, 25 / 0.8 - o);
});

test("rent flowchart: car before gas", () => {
  const ids = FLOW.rent.nodes.map((n) => n.id);
  assert.ok(ids.indexOf("car") < ids.indexOf("gas"));
  assert.ok(FLOW.rent.edges.some((e) => e.from === "pick" && e.to === "car"));
});

test("Done with gig flow: none -> No open gigs; one -> closing photo; more than one -> pick list -> photo; then miles, rolling average, ads off", () => {
  const f = DONE_FLOW;
  assert.equal(f.nodes.find((n) => n.id === "count")!.kind, "decision");
  const out = (id: string) => f.edges.filter((e) => e.from === id).map((e) => `${e.label ?? ""}>${e.to}`).sort();
  assert.deepEqual(out("done"), [">count"]);
  assert.deepEqual(out("count"), ["one>photo", "more than one>pick", "none>none"].sort());
  assert.deepEqual(out("pick"), [">photo"]);
  assert.deepEqual(out("photo"), [">miles"]);
  assert.deepEqual(out("miles"), [">avg"]);
  assert.deepEqual(out("avg"), [">ads"]);
  assert.equal(f.nodes.find((n) => n.id === "none")!.label, "No open gigs");
});

test("shop & deliver estimate: items × min/item + drop-offs × min/drop-off + drive; defaults 2 min/item, 5 min/drop-off, 1 drop-off; empty item count falls back to 25; Delivery 8, Roadie 15 unchanged", () => {
  assert.equal(L.SHOP_MIN_PER_ITEM_START, 2);
  assert.equal(L.SHOP_MIN_PER_DROP_START, 5);
  assert.equal(L.SHOP_DROP_COUNT_DEFAULT, 1);
  const drive = (12 / 25) * 60;
  close(L.guessMinutes(12, "Favor", 10), drive + 10 * 2 + 1 * 5); // defaults: 2/item, 1 drop-off × 5
  close(L.guessMinutes(12, "Favor", 10, 3, 2, 4), drive + 30 + 8);
  close(L.guessMinutes(12, "Instacart", 5, 2, 3, 2), drive + 10 + 6);
  close(L.guessMinutes(12, "Favor", 0), drive + 25, 1e-9); // empty item count: old flat 25
  close(L.guessMinutes(12, "Favor"), drive + 25, 1e-9);
  close(L.guessMinutes(12, "DoorDash", 10, 2, 2, 2), drive + 8, 1e-9);
  close(L.guessMinutes(12, "Roadie", 10, 2, 2, 2), drive + 15, 1e-9);
  const r = L.chooseJobMinutes(0, 0, 12, "Favor", 10);
  assert.equal(r.source, "estimate"); close(r.minutes, drive + 25);
  assert.equal(L.chooseJobMinutes(0, 0, 12, "Favor", 0).source, "estimate");
  assert.equal(L.chooseJobMinutes(30, 0, 12, "Favor", 10).minutes, 30, "app time still first");
  assert.equal(L.chooseJobMinutes(0, 41, 12, "Favor", 10).minutes, 41, "average still second");
});

test("variants: Camry 2022 options come from EPA with distinct MPG; hybrid 2022; EV kWh; tag on the model name; unknown car has none", () => {
  const v = L.carVariants("Toyota", "Camry", 2022);
  assert.deepEqual(v.map((x) => [x.tag, x.comb]), [["LE/SE FWD", 32], ["XLE/XSE FWD", 31], ["LE/SE AWD", 29], ["XLE/XSE AWD", 28], ["FWD", 26], ["XSE FWD", 26], ["TRD FWD", 25]]);
  assert.deepEqual([v[0].city, v[0].hwy], [28, 39]);
  const h = L.carVariants("Toyota", "Camry (hybrid)", 2022);
  assert.deepEqual(h.map((x) => [x.tag, x.comb]), [["Hybrid LE", 52], ["Hybrid SE/XLE/XSE", 46]]);
  assert.equal(L.carDisplayName("Camry (hybrid)", h[0]), "Camry Hybrid LE");
  assert.equal(L.carDisplayName("Camry", null), "Camry");
  const ev = L.carVariants("Tesla", "Model 3", 2023);
  assert.ok(ev.length >= 2 && ev.every((x) => x.kwh > 0));
  assert.equal(L.carVariants("Nobody", "Nothing", 2022).length, 0);
  // every catalog car's variants are distinct options (no two share label and mpg) and its listed mpg is one of them
  let withVariants = 0;
  for (const c of L.CAR_CATALOG) {
    const vs = L.carVariants(c.make, c.model, c.year);
    if (!vs.length) continue;
    withVariants++;
    assert.equal(new Set(vs.map((x) => x.label + "|" + x.comb)).size, vs.length, `${c.year} ${c.make} ${c.model} duplicate options`);
    if (c.mpg !== null) assert.ok(vs.some((x) => Math.abs(x.comb - c.mpg!) <= 1), `${c.year} ${c.make} ${c.model} mpg ${c.mpg} not in variants`);
  }
  assert.ok(withVariants > 3400, `${withVariants} cars have variants`);
});

test("odometer junk filter: blur, digits, non-numeric, lower than last saved, outlier for age", () => {
  const base = { raw: "75,412", blur: 500, lastSaved: null, carYear: 2022, thisYear: 2026 };
  assert.deepEqual(L.checkOdometerReading(base), { ok: true, value: 75412, reasons: [] });
  assert.match(L.checkOdometerReading({ ...base, blur: 5 }).reasons[0], /too blurry/);
  assert.match(L.checkOdometerReading({ ...base, raw: "9999999" }).reasons[0], /at most 6/);
  assert.match(L.checkOdometerReading({ ...base, raw: "12A45" }).reasons[0], /isn't a number/);
  assert.match(L.checkOdometerReading({ ...base, raw: "" }).reasons[0], /No number/);
  assert.match(L.checkOdometerReading({ ...base, raw: "0" }).reasons[0], /0 miles/);
  assert.match(L.checkOdometerReading({ ...base, lastSaved: 80000 }).reasons[0], /lower than your last saved odometer, 80,000 mi/);
  assert.equal(L.checkOdometerReading({ ...base, lastSaved: 75412 }).ok, true, "equal to the last saved is fine");
  assert.match(L.checkOdometerReading({ ...base, raw: "250000" }).reasons[0], /too high for a 2022/);
  assert.equal(L.checkOdometerReading({ ...base, raw: "200000" }).ok, true, "5 model years × 40k");
  assert.ok(L.checkOdometerReading({ ...base, blur: 5, raw: "999999" }).reasons.length >= 2, "all reasons are listed");
  // blur metric: flat image scores 0, a sharp edge scores high
  const flat = new Array(64).fill(100); assert.equal(L.laplacianVariance(flat, 8, 8), 0);
  const edge = flat.map((_, i) => (i % 8 < 4 ? 0 : 255)); assert.ok(L.laplacianVariance(edge, 8, 8) > L.ODO_BLUR_MIN);
  const src = L.checkOdometerReading.toString(); assert.doesNotMatch(src, /fetch|XMLHttp/, "no network calls");
});

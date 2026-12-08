// Payout and time-estimate math checks. Tests marked "SPEC TEST, NOT BUILT" describe behavior that is not in
// giggity/app.canvas.tsx yet; they use node:test todo so they are counted as todo, never as a pass.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as L from "../giggity-logic.ts";

const close = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

// 3. Rental weekly cost split across configurable weekly hours (logic level).
test("3 rental hourly: Sentra $239.46/week ÷ 40 h = $5.99/h; 30 h = $7.98/h; 50 h = $4.79/h", () => {
  const weekly = 239.46;
  // One rental week = 7 rental days (rentalDays), so daily r = weekly ÷ 7; hours per day = weekly hours ÷ 7.
  const rDay = L.rentPerDay(weekly, L.rentalDays(0, 1, 0));
  close(rDay, 239.46 / 7);
  for (const [w, expected] of [[40, 5.99], [30, 7.98], [50, 4.79]] as const) {
    const hDay = L.hoursPerDay(0, 0, w); // typed weekly hours, no days: spread over 7 days
    close(hDay, w / 7);
    const rentalPerHour = rDay / hDay; // vehicle part of o, before gas
    close(rentalPerHour, weekly / w);
    close(Math.round(rentalPerHour * 100) / 100, expected, 1e-9);
  }
});

// 4. Favor shop-and-deliver estimate.
test("4 Favor estimate: 18 items × 2 + 1 drop-off × 5 + 6.2 mi ÷ 25 mph = 36 + 5 + 14.88 = 55.88 min", () => {
  const drive = (6.2 / 25) * 60;
  close(drive, 14.88);
  close(L.guessMinutes(6.2, "Favor", 18), 55.88);
  // custom minutes per item 1.5: 18 × 1.5 + 5 + 14.88 = 46.88
  close(L.guessMinutes(6.2, "Favor", 18, 1.5), 46.88);
  // 9 items, 2 drop-offs, 3.4 mi: 18 + 10 + 8.16 = 36.16
  close(L.guessMinutes(3.4, "Favor", 9, 2, 2, 5), 36.16);
  const r = L.chooseJobMinutes(0, 0, 6.2, "Favor", 18);
  assert.equal(r.source, "estimate"); close(r.minutes, 55.88);
});

// 5. Drop-off defaults.
test("5 drop-off defaults: 5 min per drop-off, 1 drop-off; typed 3 drop-offs × 4 min", () => {
  assert.equal(L.SHOP_MIN_PER_DROP_START, 5);
  assert.equal(L.SHOP_DROP_COUNT_DEFAULT, 1);
  assert.equal(L.SHOP_MIN_PER_ITEM_START, 2);
  const drive = (5 / 25) * 60; // 12 min
  close(L.guessMinutes(5, "Favor", 4), 8 + 5 + 12); // 25
  close(L.guessMinutes(5, "Favor", 4, 2, 3, 4), 8 + 12 + 12); // 32
});

// ---- SPEC TESTS, NOT BUILT (no such behavior in giggity/app.canvas.tsx) ----

test.todo("SPEC TEST, NOT BUILT 1: per-hour and per-mile payout ranges from one base number across mileage brackets 0–5, 5–10, 10–20 mi");
// Expected (hand-checked), base $0.19/mi, Sentra rental $239.46/wk ÷ 40 h = $5.9865/h, sample Favor offer $19.75, 6.2 mi:
//   pickup leg 0.8–3.1 mi and 3–9 min (mock-up sample logs) → miles 7.0–9.3, time 44.95–50.95 min
//   net = 19.75 − 0.19 × miles − 5.9865 × time/60 → $12.90–$13.94
//   per hour = net ÷ time → $15.19–$18.60/hr ; per mile = net ÷ miles → $1.39–$1.99/mi
// Giggity has single-value perMilePay/perHourPay only; no bracket or range function exists.

test.todo("SPEC TEST, NOT BUILT 2: per-mile cost as a range per bracket from one base number");
// Expected, base $0.19/mi: 0–5 mi → $0.00–$0.95 ; 5–10 mi → $0.95–$1.90 ; 10–20 mi → $1.90–$3.80.
// Only in the mock-up Page's car tab; Giggity has one m value (maintPerMile), no bracket ranges.

test.todo("SPEC TEST, NOT BUILT 6: averaging fallback per address → per chain → per platform, using the most specific level with enough data");
// Expected example: address has 2 logs (below a threshold, e.g. 3) → use chain average; chain has 6 logs → use chain.
// If chain also short → platform average. Giggity averages minutes per job type only (avgMinutesFor / SAMPLE_RUNS, app.canvas.tsx ~3663–3678); no chain or address level.
// Zero data: with no average, chooseJobMinutes (line ~3879) falls through to the estimate and labels it "estimate", so no level gives a blank time.

test.todo("SPEC TEST, NOT BUILT 7: expected completion time includes the pickup leg");
// Expected: Favor 18 items, 6.2 mi → core 55.88 min (items 36 + drop-off 5 + drive 14.88) + pickup-leg 3–9 min → 58.88–64.88 min.
// Giggity guessMinutes has no pickup-leg input; its drive comment mentions pickup, but no separate term exists.

test.todo("SPEC TEST, NOT BUILT 8: one-hour grace auto-timeout hard drop");
// Expected: expected 56 min → cutoff 116 min. At 115 min open, no end odometer photo → still open.
// At 117 min with no end odometer photo → dropped, not logged (no rolling-average update). With an end photo at 117 → closed and logged.
// Giggity marks skipped gigs "stale" only when "Next gig starts" is tapped; there is no time-based timeout.

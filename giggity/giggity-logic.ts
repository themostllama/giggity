// GENERATED from app.canvas.tsx by extract-logic.mjs. Do not edit by hand.

export type SampleCar = { year: number; make: string; model: string; mpg: number; tco5: number; fuel5: number };
// EXAMPLE DATA: Edmunds 5-year cost to own and its fuel part, plus EPA combined mpg, for a few common cars.
export const SAMPLE_CARS: SampleCar[] = [
  { year: 2025, make: "Nissan", model: "Sentra", mpg: 34, tco5: 34747, fuel5: 9202 },
  { year: 2025, make: "Toyota", model: "Corolla", mpg: 35, tco5: 33274, fuel5: 8952 },
  { year: 2025, make: "Toyota", model: "Camry", mpg: 51, tco5: 32111, fuel5: 6104 },
  { year: 2025, make: "Honda", model: "Civic", mpg: 36, tco5: 32871, fuel5: 8701 },
  { year: 2020, make: "Honda", model: "Civic", mpg: 33, tco5: 33813, fuel5: 9494 },
  { year: 2020, make: "Toyota", model: "Corolla", mpg: 33, tco5: 34495, fuel5: 9494 },
];
export const EDMUNDS_MILES = 75000;
export const MR_SHARE = 0.1013;
export const MILES_PER_YEAR = 15000;
export const MONTH_DAYS = 30;
export const WEEK_DAYS = 7;
export const AD_FREE_MS = 2 * 60 * 60 * 1000;

export function parseNum(s: string): number {
  const t = String(s ?? "").trim().replace(/[$,\s]/g, "").replace(/\/?(gallons?|gal)$/i, "");
  if (!/^\d*\.?\d+$/.test(t)) return 0;
  const n = parseFloat(t);
  return isFinite(n) && n > 0 ? n : 0;
}
export function findCar(year: number, make: string, model: string): SampleCar | null {
  const k = (s: string) => s.trim().toLowerCase();
  return SAMPLE_CARS.find((c: SampleCar) => c.year === year && k(c.make) === k(make) && k(c.model) === k(model)) ?? null;
}
export function fleetCurve(age: number): number {
  const a = Math.min(Math.max(age, 1), 15);
  return 0.07 + ((0.315 - 0.07) * (a - 1)) / 14;
}
// f: age/mileage factor. Effective age is the older of calendar age and odometer ÷ 15,000 miles a year; 1.00 = a 3-year-old car.
export function ageMileageFactor(year: number, odometer: number, nowYear: number): number {
  const age = Math.max(nowYear - year, 1);
  const milesAge = odometer > 0 ? odometer / MILES_PER_YEAR : 0;
  return fleetCurve(Math.max(age, milesAge)) / fleetCurve(3);
}
// m = (Edmunds 5-year cost to own − fuel) ÷ 75,000 + 0.1013 × (f − 1)
export function maintPerMile(car: SampleCar, f: number): number {
  return (car.tco5 - car.fuel5) / EDMUNDS_MILES + MR_SHARE * (f - 1);
}
export function gasPerMile(gasPrice: number, mpg: number): number {
  return gasPrice > 0 && mpg > 0 ? gasPrice / mpg : 0;
}
export function costPerMile(m: number, g: number): number {
  return m + g;
}
export function rentalDays(months: number, weeks: number, days: number): number {
  return months * MONTH_DAYS + weeks * WEEK_DAYS + days;
}
export function rentPerDay(total: number, days: number): number {
  return total > 0 && days > 0 ? total / days : 0;
}
export function weeklyHours(hrsPerDay: number, daysPerWeek: number): number {
  return hrsPerDay * daysPerWeek;
}
// h: hours per day. Typed w with no days entered is spread over 7 days.
export function hoursPerDay(hrsPerDay: number, daysPerWeek: number, weeklyTyped: number): number {
  if (hrsPerDay > 0) return hrsPerDay;
  if (weeklyTyped > 0) return weeklyTyped / (daysPerWeek > 0 ? daysPerWeek : WEEK_DAYS);
  return 0;
}
// Vehicle cost per day: r for rent; m × miles per day for own or finance.
export function vehicleCostPerDay(branch: "own" | "rent", r: number, m: number, milesPerDay: number): number {
  return branch === "rent" ? r : m * milesPerDay;
}
export function dailyOverhead(vehicleDay: number, g: number, milesPerDay: number): number {
  return vehicleDay + g * milesPerDay;
}
// o = (vehicle cost per day + g × miles per day) ÷ h
export function overheadPerHour(vehicleDay: number, g: number, milesPerDay: number, h: number): number {
  return h > 0 ? dailyOverhead(vehicleDay, g, milesPerDay) / h : 0;
}
export function overheadPerHourWeekly(weeklyVehicleCost: number, g: number, weeklyMiles: number, w: number): number {
  return w > 0 ? (weeklyVehicleCost + g * weeklyMiles) / w : 0;
}
// Per-mile pay = payout ÷ miles − g (gas only; shares nothing with the per-hour readout except g)
export function perMilePay(payout: number, miles: number, g: number): number | null {
  return payout > 0 && miles > 0 ? payout / miles - g : null;
}
// Per-hour pay = payout ÷ job hours − o
export function perHourPay(payout: number, minutes: number, o: number): number | null {
  return payout > 0 && minutes > 0 ? payout / (minutes / 60) - o : null;
}

export type RunAvg = { type: string; runs: number; avgMin: number };
// EXAMPLE DATA: rolling average minutes per job type.
export const SAMPLE_RUNS: RunAvg[] = [
  { type: "Roadie", runs: 12, avgMin: 48 },
  { type: "DoorDash", runs: 30, avgMin: 26 },
  { type: "Favor", runs: 18, avgMin: 41 },
  { type: "Amazon Flex", runs: 5, avgMin: 210 },
];
export function addRun(list: RunAvg[], type: string, minutes: number): RunAvg[] {
  if (!(minutes > 0)) return list;
  const hit = list.find((r: RunAvg) => r.type === type);
  if (!hit) return [...list, { type, runs: 1, avgMin: minutes }];
  return list.map((r: RunAvg) => (r.type === type ? { type, runs: r.runs + 1, avgMin: (r.avgMin * r.runs + minutes) / (r.runs + 1) } : r));
}
export function avgMinutesFor(list: RunAvg[], type: string): number {
  const hit = list.find((r: RunAvg) => r.type === type);
  return hit ? hit.avgMin : 0;
}

export type Timer = { id: number; gig: string; type: string; startedAt: number; startPhoto: boolean; metAtPickup: boolean; status: "open" | "closed" | "stale"; closedAt: number | null; endPhoto: boolean };
export type Loop = { timers: Timer[]; nextId: number; pickId: number | null; adFreeUntil: number | null };
export type LoopAction =
  | { kind: "activate"; gig: string; type: string; now: number; photo: boolean }
  | { kind: "met"; id: number }
  | { kind: "pick"; id: number }
  | { kind: "cancelPick" }
  | { kind: "closePhoto"; now: number }
  | { kind: "nextGig"; gig: string; type: string; now: number };
export const LOOP_START: Loop = { timers: [], nextId: 1, pickId: null, adFreeUntil: null };

export function grantAdFree(now: number): number {
  return now + AD_FREE_MS;
}
export function isAdFree(until: number | null, now: number): boolean {
  return until !== null && now < until;
}
export function countdown(until: number | null, now: number): string {
  const ms = until === null ? 0 : Math.min(Math.max(until - now, 0), AD_FREE_MS);
  const s = Math.ceil(ms / 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${Math.floor(s / 3600)}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}
// Done list: open timers where the driver met up at the pickup spot (read from the screenshot).
export function doneList(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "open" && t.metAtPickup);
}
export function photoPairs(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "closed" && t.startPhoto && t.endPhoto);
}
export function newTimer(s: Loop, gig: string, type: string, now: number, photo: boolean): Timer {
  return { id: s.nextId, gig, type, startedAt: now, startPhoto: photo, metAtPickup: false, status: "open", closedAt: null, endPhoto: false };
}
export function loopReduce(s: Loop, a: LoopAction): Loop {
  if (a.kind === "activate") {
    return { ...s, timers: [...s.timers, newTimer(s, a.gig, a.type, a.now, a.photo)], nextId: s.nextId + 1, adFreeUntil: a.photo ? grantAdFree(a.now) : s.adFreeUntil };
  }
  if (a.kind === "met") {
    return { ...s, timers: s.timers.map((t: Timer) => (t.id === a.id ? { ...t, metAtPickup: true } : t)) };
  }
  if (a.kind === "pick") {
    return doneList(s).some((t: Timer) => t.id === a.id) ? { ...s, pickId: a.id } : s;
  }
  if (a.kind === "cancelPick") return { ...s, pickId: null };
  if (a.kind === "closePhoto") {
    if (s.pickId === null) return s;
    const id = s.pickId;
    return { ...s, pickId: null, adFreeUntil: grantAdFree(a.now), timers: s.timers.map((t: Timer) => (t.id === id ? { ...t, status: "closed", closedAt: a.now, endPhoto: true } : t)) };
  }
  // nextGig: open timers whose Done tap was skipped go stale (no close-out photo, left out of fuel data); the next gig's timer starts on its own.
  const aged: Timer[] = s.timers.map((t: Timer) => (t.status === "open" ? { ...t, status: "stale" } : t));
  return { ...s, pickId: null, timers: [...aged, newTimer(s, a.gig, a.type, a.now, false)], nextId: s.nextId + 1 };
}

export const DISCLAIMER_INTRO = "These apply only to the per-hour cost estimate, which becomes overhead in the main equation.";
export const DISCLAIMER_LINES: string[] = [
  "Assumes a full-time job",
  "No maintenance costs",
  "Personal use of the car not counted",
  "Gig and delivery driving use",
  "Working exactly the hours entered (more hours = lower overhead per hour)",
];
export const DISCLAIMER_FOOTER = "This hourly rate undersells by an amount that can't be measured, since upkeep is covered in the daily rental number.";

export type FlowNode = { id: string; label: string; role: "pick" | "input" | "derived" };
export type FlowEdge = { from: string; to: string };
export const FLOW: { own: { nodes: FlowNode[]; edges: FlowEdge[] }; rent: { nodes: FlowNode[]; edges: FlowEdge[] } } = {
  own: {
    nodes: [
      { id: "pick", label: "Own or Finance", role: "pick" },
      { id: "car", label: "Year, make, model, odometer", role: "input" },
      { id: "m", label: "m", role: "derived" },
      { id: "mpg", label: "mpg", role: "derived" },
      { id: "gas", label: "$g /gallon", role: "input" },
      { id: "g", label: "g = $g ÷ mpg", role: "derived" },
      { id: "c", label: "c = m + g", role: "derived" },
      { id: "miles", label: "Miles per day", role: "input" },
      { id: "hours", label: "Hours per week", role: "input" },
      { id: "h", label: "h", role: "derived" },
      { id: "o", label: "o = (m × miles + g × miles) ÷ h", role: "derived" },
      { id: "timing", label: "Job timing", role: "input" },
      { id: "offer", label: "Offer readouts", role: "derived" },
    ],
    edges: [
      { from: "pick", to: "car" }, { from: "car", to: "m" }, { from: "car", to: "mpg" },
      { from: "gas", to: "g" }, { from: "mpg", to: "g" }, { from: "m", to: "c" }, { from: "g", to: "c" },
      { from: "hours", to: "h" }, { from: "c", to: "o" }, { from: "miles", to: "o" }, { from: "h", to: "o" },
      { from: "g", to: "offer" }, { from: "o", to: "offer" }, { from: "timing", to: "offer" },
    ],
  },
  rent: {
    nodes: [
      { id: "pick", label: "Rent or Lease", role: "pick" },
      { id: "gas", label: "$g /gallon", role: "input" },
      { id: "car", label: "Make, model, year, odometer", role: "input" },
      { id: "mpg", label: "mpg", role: "derived" },
      { id: "g", label: "g = $g ÷ mpg", role: "derived" },
      { id: "cost", label: "Total cost over months, weeks, days", role: "input" },
      { id: "r", label: "r = total ÷ days", role: "derived" },
      { id: "hours", label: "Hours per week", role: "input" },
      { id: "h", label: "h", role: "derived" },
      { id: "miles", label: "Miles per day", role: "input" },
      { id: "o", label: "o = (r + g × miles) ÷ h", role: "derived" },
      { id: "timing", label: "Job timing", role: "input" },
      { id: "offer", label: "Offer readouts", role: "derived" },
    ],
    edges: [
      { from: "pick", to: "gas" }, { from: "car", to: "mpg" }, { from: "gas", to: "g" }, { from: "mpg", to: "g" },
      { from: "cost", to: "r" }, { from: "hours", to: "h" },
      { from: "r", to: "o" }, { from: "g", to: "o" }, { from: "miles", to: "o" }, { from: "h", to: "o" },
      { from: "g", to: "offer" }, { from: "o", to: "offer" }, { from: "timing", to: "offer" },
    ],
  },
};

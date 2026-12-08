// GENERATED from app.canvas.tsx by extract-logic.mjs. Do not edit by hand.

export type SampleCar = { year: number; make: string; model: string; mpg: number; tco5: number; fuel5: number };
// Car table: EPA combined mpg (fueleconomy.gov) and Edmunds 5-year cost to own with its fuel part. Every row has mpg and the Edmunds numbers m needs.
export const SAMPLE_CARS: SampleCar[] = [
  { year: 2020, make: "Chevrolet", model: "Equinox", mpg: 28, tco5: 38251, fuel5: 11184 },
  { year: 2025, make: "Chevrolet", model: "Equinox", mpg: 27, tco5: 47186, fuel5: 11601 },
  { year: 2020, make: "Chevrolet", model: "Trax", mpg: 28, tco5: 35715, fuel5: 11184 },
  { year: 2025, make: "Chevrolet", model: "Trax", mpg: 30, tco5: 39745, fuel5: 10433 },
  { year: 2020, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: 44337, fuel5: 14230 },
  { year: 2025, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: 59252, fuel5: 14230 },
  { year: 2020, make: "Honda", model: "Accord", mpg: 33, tco5: 37153, fuel5: 9494 },
  { year: 2025, make: "Honda", model: "Accord", mpg: 32, tco5: 36069, fuel5: 9785 },
  { year: 2020, make: "Honda", model: "CR-V", mpg: 30, tco5: 37752, fuel5: 10433 },
  { year: 2025, make: "Honda", model: "CR-V", mpg: 30, tco5: 40433, fuel5: 10433 },
  { year: 2020, make: "Honda", model: "Civic", mpg: 33, tco5: 33813, fuel5: 9494 },
  { year: 2021, make: "Honda", model: "Civic", mpg: 33, tco5: 36913, fuel5: 9494 },
  { year: 2023, make: "Honda", model: "Civic", mpg: 35, tco5: 35412, fuel5: 8952 },
  { year: 2025, make: "Honda", model: "Civic", mpg: 36, tco5: 32871, fuel5: 8701 },
  { year: 2025, make: "Honda", model: "HR-V", mpg: 28, tco5: 37932, fuel5: 11184 },
  { year: 2025, make: "Honda", model: "Odyssey", mpg: 22, tco5: 50364, fuel5: 14230 },
  { year: 2025, make: "Hyundai", model: "Elantra", mpg: 36, tco5: 31135, fuel5: 8701 },
  { year: 2025, make: "Hyundai", model: "Kona", mpg: 31, tco5: 37054, fuel5: 10098 },
  { year: 2025, make: "Hyundai", model: "Sonata", mpg: 32, tco5: 37741, fuel5: 9785 },
  { year: 2025, make: "Hyundai", model: "Tucson", mpg: 28, tco5: 40818, fuel5: 11184 },
  { year: 2024, make: "Kia", model: "Forte", mpg: 34, tco5: 34442, fuel5: 9202 },
  { year: 2025, make: "Kia", model: "K5", mpg: 30, tco5: 41454, fuel5: 10433 },
  { year: 2025, make: "Kia", model: "Seltos", mpg: 31, tco5: 37591, fuel5: 10098 },
  { year: 2025, make: "Kia", model: "Soul", mpg: 30, tco5: 34417, fuel5: 10433 },
  { year: 2025, make: "Mazda", model: "CX-5", mpg: 25, tco5: 42172, fuel5: 12520 },
  { year: 2025, make: "Mazda", model: "Mazda3", mpg: 31, tco5: 34958, fuel5: 10098 },
  { year: 2025, make: "Nissan", model: "Altima", mpg: 31, tco5: 40582, fuel5: 10098 },
  { year: 2025, make: "Nissan", model: "Rogue", mpg: 33, tco5: 42434, fuel5: 9494 },
  { year: 2020, make: "Nissan", model: "Sentra", mpg: 33, tco5: 34704, fuel5: 9494 },
  { year: 2025, make: "Nissan", model: "Sentra", mpg: 34, tco5: 34747, fuel5: 9202 },
  { year: 2025, make: "Nissan", model: "Versa", mpg: 35, tco5: 33015, fuel5: 8952 },
  { year: 2025, make: "Subaru", model: "Crosstrek", mpg: 29, tco5: 37704, fuel5: 10788 },
  { year: 2025, make: "Subaru", model: "Impreza", mpg: 30, tco5: 37186, fuel5: 10433 },
  { year: 2024, make: "Toyota", model: "Camry (gas)", mpg: 32, tco5: 37904, fuel5: 9785 },
  { year: 2025, make: "Toyota", model: "Camry (hybrid)", mpg: 51, tco5: 32111, fuel5: 6104 },
  { year: 2020, make: "Toyota", model: "Corolla", mpg: 33, tco5: 34495, fuel5: 9494 },
  { year: 2025, make: "Toyota", model: "Corolla", mpg: 35, tco5: 33274, fuel5: 8952 },
  { year: 2025, make: "Toyota", model: "Corolla Cross", mpg: 32, tco5: 34505, fuel5: 9785 },
  { year: 2025, make: "Toyota", model: "Highlander", mpg: 25, tco5: 51310, fuel5: 12520 },
  { year: 2025, make: "Toyota", model: "Prius", mpg: 57, tco5: 33007, fuel5: 5488 },
  { year: 2025, make: "Toyota", model: "RAV4", mpg: 30, tco5: 39460, fuel5: 10433 },
  { year: 2025, make: "Toyota", model: "Sienna (hybrid)", mpg: 36, tco5: 40718, fuel5: 8701 },
  { year: 2025, make: "Volkswagen", model: "Jetta", mpg: 33, tco5: 35177, fuel5: 9494 },
];
export const EDMUNDS_MILES = 75000;
export const MR_SHARE = 0.1013;
export const MILES_PER_YEAR = 15000;
export const MONTH_DAYS = 30;
export const WEEK_DAYS = 7;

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
// Promotions (optional, default 0). Effective $g = $g − gas discount (cents per gallon ÷ 100), never below 0.
export function effectiveGasPrice(gasPrice: number, discountCents: number): number {
  return gasPrice > 0 ? Math.max(gasPrice - discountCents / 100, 0) : 0;
}
// Promo or bonus in dollars (peak pay, quest, promo-code credit) adds to the offer payout for both readouts.
export function payoutWithPromo(payout: number, promo: number): number {
  return payout + promo;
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

// Per job type: average minutes over `runs` completed runs, and average miles over `mileRuns` runs that have odometer miles.
export type RunAvg = { type: string; runs: number; avgMin: number; mileRuns: number; avgMiles: number };
// EXAMPLE DATA: rolling averages per job type (no odometer miles yet).
export const SAMPLE_RUNS: RunAvg[] = [
  { type: "Roadie", runs: 12, avgMin: 48, mileRuns: 0, avgMiles: 0 },
  { type: "DoorDash", runs: 30, avgMin: 26, mileRuns: 0, avgMiles: 0 },
  { type: "Favor", runs: 18, avgMin: 41, mileRuns: 0, avgMiles: 0 },
  { type: "Amazon Flex", runs: 5, avgMin: 210, mileRuns: 0, avgMiles: 0 },
];
export function addRun(list: RunAvg[], type: string, minutes: number, gigMiles: number | null = null): RunAvg[] {
  const hasMiles = gigMiles !== null && gigMiles >= 0;
  if (!(minutes > 0)) return list;
  const hit = list.find((r: RunAvg) => r.type === type);
  if (!hit) return [...list, { type, runs: 1, avgMin: minutes, mileRuns: hasMiles ? 1 : 0, avgMiles: hasMiles ? (gigMiles as number) : 0 }];
  return list.map((r: RunAvg) => {
    if (r.type !== type) return r;
    const mileRuns = r.mileRuns + (hasMiles ? 1 : 0);
    const avgMiles = hasMiles ? (r.avgMiles * r.mileRuns + (gigMiles as number)) / mileRuns : r.avgMiles;
    return { type, runs: r.runs + 1, avgMin: (r.avgMin * r.runs + minutes) / (r.runs + 1), mileRuns, avgMiles };
  });
}
export function avgMinutesFor(list: RunAvg[], type: string): number {
  const hit = list.find((r: RunAvg) => r.type === type);
  return hit ? hit.avgMin : 0;
}

export type Timer = { id: number; gig: string; type: string; startedAt: number; startOdo: number | null; metAtPickup: boolean; status: "open" | "closed" | "stale"; closedAt: number | null; endOdo: number | null; miles: number | null };
export type Loop = { timers: Timer[]; nextId: number; pickId: number | null; adFreeUntil: number | null; closeError: string | null };
export type LoopAction =
  | { kind: "activate"; gig: string; type: string; now: number; odo: number | null }
  | { kind: "met"; id: number }
  | { kind: "pick"; id: number }
  | { kind: "cancelPick" }
  | { kind: "closePhoto"; now: number; odo: number | null }
  | { kind: "nextGig"; gig: string; type: string; now: number };
export const LOOP_START: Loop = { timers: [], nextId: 1, pickId: null, adFreeUntil: null, closeError: null };

// A completed odometer start/end pair removes ads until the end of that calendar day (local midnight, exclusive).
export function endOfDay(now: number): number {
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0).getTime();
}
export function isAdFree(until: number | null, now: number): boolean {
  return until !== null && now < until;
}
export const ACTIVATE_NOTICE = "Snap your odometer at the start and end of a gig to remove ads for the day. You only need to do it once per day. Doing it more often improves the accuracy of your numbers over time.";
// Done list: open timers where the driver met up at the pickup spot (read from the screenshot).
export function doneList(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "open" && t.metAtPickup);
}
// Gig miles = closing odometer − starting odometer; null when either reading is missing or the closing reading is lower.
export function gigMilesFromOdo(start: number | null, end: number | null): number | null {
  if (start === null || end === null || end < start) return null;
  return end - start;
}
export function photoPairs(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "closed" && t.miles !== null);
}
export function newTimer(s: Loop, gig: string, type: string, now: number, odo: number | null): Timer {
  return { id: s.nextId, gig, type, startedAt: now, startOdo: odo, metAtPickup: false, status: "open", closedAt: null, endOdo: null, miles: null };
}
export function loopReduce(s: Loop, a: LoopAction): Loop {
  if (a.kind === "activate") {
    // A start reading alone doesn't earn ad-free; the pair has to be completed at close-out.
    return { ...s, timers: [...s.timers, newTimer(s, a.gig, a.type, a.now, a.odo)], nextId: s.nextId + 1, closeError: null };
  }
  if (a.kind === "met") {
    return { ...s, timers: s.timers.map((t: Timer) => (t.id === a.id ? { ...t, metAtPickup: true } : t)) };
  }
  if (a.kind === "pick") {
    return doneList(s).some((t: Timer) => t.id === a.id) ? { ...s, pickId: a.id } : s;
  }
  if (a.kind === "cancelPick") return { ...s, pickId: null, closeError: null };
  if (a.kind === "closePhoto") {
    if (s.pickId === null) return s;
    const id = s.pickId;
    const t0 = s.timers.find((t: Timer) => t.id === id)!;
    if (a.odo === null) return { ...s, closeError: "Enter the closing odometer reading." };
    if (t0.startOdo !== null && a.odo < t0.startOdo) return { ...s, closeError: `Closing odometer ${a.odo} is lower than the starting ${t0.startOdo}. Check the photo.` };
    const miles = gigMilesFromOdo(t0.startOdo, a.odo);
    return { ...s, pickId: null, closeError: null, adFreeUntil: miles !== null ? endOfDay(a.now) : s.adFreeUntil, timers: s.timers.map((t: Timer) => (t.id === id ? { ...t, status: "closed", closedAt: a.now, endOdo: a.odo, miles } : t)) };
  }
  // nextGig: open timers whose Done tap was skipped go stale (no closing odometer photo, left out of the miles data); the next gig's timer starts on its own.
  const aged: Timer[] = s.timers.map((t: Timer) => (t.status === "open" ? { ...t, status: "stale" } : t));
  return { ...s, pickId: null, closeError: null, timers: [...aged, newTimer(s, a.gig, a.type, a.now, null)], nextId: s.nextId + 1 };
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

export type FlowNode = { id: string; label: string; role: "pick" | "input" | "derived" | "promo" };
export type FlowEdge = { from: string; to: string };
export const FLOW: { own: { nodes: FlowNode[]; edges: FlowEdge[] }; rent: { nodes: FlowNode[]; edges: FlowEdge[] } } = {
  own: {
    nodes: [
      { id: "pick", label: "Own or Finance", role: "pick" },
      { id: "car", label: "Year, make, model, odometer", role: "input" },
      { id: "m", label: "m", role: "derived" },
      { id: "mpg", label: "mpg", role: "derived" },
      { id: "gas", label: "$g /gallon", role: "input" },
      { id: "disc", label: "Gas discount ¢/gallon", role: "promo" },
      { id: "g", label: "g = ($g − discount) ÷ mpg", role: "derived" },
      { id: "c", label: "c = m + g", role: "derived" },
      { id: "payout", label: "Payout $", role: "input" },
      { id: "promo", label: "Promo or bonus $", role: "promo" },
      { id: "miles", label: "Miles per day", role: "input" },
      { id: "hours", label: "Hours per week", role: "input" },
      { id: "h", label: "h", role: "derived" },
      { id: "o", label: "o = (m × miles + g × miles) ÷ h", role: "derived" },
      { id: "timing", label: "Job timing", role: "input" },
      { id: "offer", label: "Offer readouts", role: "derived" },
    ],
    edges: [
      { from: "pick", to: "car" }, { from: "car", to: "m" }, { from: "car", to: "mpg" },
      { from: "gas", to: "g" }, { from: "disc", to: "gas" }, { from: "mpg", to: "g" }, { from: "m", to: "c" }, { from: "g", to: "c" },
      { from: "hours", to: "h" }, { from: "c", to: "o" }, { from: "miles", to: "o" }, { from: "h", to: "o" },
      { from: "g", to: "offer" }, { from: "o", to: "offer" }, { from: "timing", to: "offer" },
      { from: "payout", to: "offer" }, { from: "promo", to: "payout" },
    ],
  },
  rent: {
    nodes: [
      { id: "pick", label: "Rent or Lease", role: "pick" },
      { id: "gas", label: "$g /gallon", role: "input" },
      { id: "disc", label: "Gas discount ¢/gallon", role: "promo" },
      { id: "car", label: "Make, model, year, odometer", role: "input" },
      { id: "mpg", label: "mpg", role: "derived" },
      { id: "g", label: "g = ($g − discount) ÷ mpg", role: "derived" },
      { id: "payout", label: "Payout $", role: "input" },
      { id: "promo", label: "Promo or bonus $", role: "promo" },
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
      { from: "pick", to: "gas" }, { from: "disc", to: "gas" }, { from: "car", to: "mpg" }, { from: "gas", to: "g" }, { from: "mpg", to: "g" },
      { from: "payout", to: "offer" }, { from: "promo", to: "payout" },
      { from: "cost", to: "r" }, { from: "hours", to: "h" },
      { from: "r", to: "o" }, { from: "g", to: "o" }, { from: "miles", to: "o" }, { from: "h", to: "o" },
      { from: "g", to: "offer" }, { from: "o", to: "offer" }, { from: "timing", to: "offer" },
    ],
  },
};
// Vehicle entry dropdowns: Make, then Model (filtered by make), then Year (only years in the table for that make and model), then Odometer.
export function carMakes(): string[] {
  return Array.from(new Set(SAMPLE_CARS.map((c: SampleCar) => c.make))).sort();
}
export function carModels(make: string): string[] {
  return Array.from(new Set(SAMPLE_CARS.filter((c: SampleCar) => c.make === make).map((c: SampleCar) => c.model))).sort();
}
export function carYears(make: string, model: string): string[] {
  return Array.from(new Set(SAMPLE_CARS.filter((c: SampleCar) => c.make === make && c.model === model).map((c: SampleCar) => String(c.year)))).sort().reverse();
}

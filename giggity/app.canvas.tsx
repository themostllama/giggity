import { Page, Section, Text, Button, Input, Select, Grid, Metrics, Table, Callout, Diagram, Segmented, useState, useEffect, useGrokTheme } from "grok/canvas";

// ==== GIGGITY LOGIC START ====
type SampleCar = { year: number; make: string; model: string; mpg: number; tco5: number; fuel5: number };
// Car table: EPA combined mpg (fueleconomy.gov) and Edmunds 5-year cost to own with its fuel part. Every row has mpg and the Edmunds numbers m needs.
const SAMPLE_CARS: SampleCar[] = [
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
const EDMUNDS_MILES = 75000;
const MR_SHARE = 0.1013;
const MILES_PER_YEAR = 15000;
const MONTH_DAYS = 30;
const WEEK_DAYS = 7;

function parseNum(s: string): number {
  const t = String(s ?? "").trim().replace(/[$,\s]/g, "").replace(/\/?(gallons?|gal)$/i, "");
  if (!/^\d*\.?\d+$/.test(t)) return 0;
  const n = parseFloat(t);
  return isFinite(n) && n > 0 ? n : 0;
}
function findCar(year: number, make: string, model: string): SampleCar | null {
  const k = (s: string) => s.trim().toLowerCase();
  return SAMPLE_CARS.find((c: SampleCar) => c.year === year && k(c.make) === k(make) && k(c.model) === k(model)) ?? null;
}
function fleetCurve(age: number): number {
  const a = Math.min(Math.max(age, 1), 15);
  return 0.07 + ((0.315 - 0.07) * (a - 1)) / 14;
}
// f: age/mileage factor. Effective age is the older of calendar age and odometer ÷ 15,000 miles a year; 1.00 = a 3-year-old car.
function ageMileageFactor(year: number, odometer: number, nowYear: number): number {
  const age = Math.max(nowYear - year, 1);
  const milesAge = odometer > 0 ? odometer / MILES_PER_YEAR : 0;
  return fleetCurve(Math.max(age, milesAge)) / fleetCurve(3);
}
// m = (Edmunds 5-year cost to own − fuel) ÷ 75,000 + 0.1013 × (f − 1)
function maintPerMile(car: SampleCar, f: number): number {
  return (car.tco5 - car.fuel5) / EDMUNDS_MILES + MR_SHARE * (f - 1);
}
// Promotions (optional, default 0). Effective $g = $g − gas discount (cents per gallon ÷ 100), never below 0.
function effectiveGasPrice(gasPrice: number, discountCents: number): number {
  return gasPrice > 0 ? Math.max(gasPrice - discountCents / 100, 0) : 0;
}
// Promo or bonus in dollars (peak pay, quest, promo-code credit) adds to the offer payout for both readouts.
function payoutWithPromo(payout: number, promo: number): number {
  return payout + promo;
}
function gasPerMile(gasPrice: number, mpg: number): number {
  return gasPrice > 0 && mpg > 0 ? gasPrice / mpg : 0;
}
function costPerMile(m: number, g: number): number {
  return m + g;
}
function rentalDays(months: number, weeks: number, days: number): number {
  return months * MONTH_DAYS + weeks * WEEK_DAYS + days;
}
function rentPerDay(total: number, days: number): number {
  return total > 0 && days > 0 ? total / days : 0;
}
function weeklyHours(hrsPerDay: number, daysPerWeek: number): number {
  return hrsPerDay * daysPerWeek;
}
// h: hours per day. Typed w with no days entered is spread over 7 days.
function hoursPerDay(hrsPerDay: number, daysPerWeek: number, weeklyTyped: number): number {
  if (hrsPerDay > 0) return hrsPerDay;
  if (weeklyTyped > 0) return weeklyTyped / (daysPerWeek > 0 ? daysPerWeek : WEEK_DAYS);
  return 0;
}
// Vehicle cost per day: r for rent; m × miles per day for own or finance.
function vehicleCostPerDay(branch: "own" | "rent", r: number, m: number, milesPerDay: number): number {
  return branch === "rent" ? r : m * milesPerDay;
}
function dailyOverhead(vehicleDay: number, g: number, milesPerDay: number): number {
  return vehicleDay + g * milesPerDay;
}
// o = (vehicle cost per day + g × miles per day) ÷ h
function overheadPerHour(vehicleDay: number, g: number, milesPerDay: number, h: number): number {
  return h > 0 ? dailyOverhead(vehicleDay, g, milesPerDay) / h : 0;
}
function overheadPerHourWeekly(weeklyVehicleCost: number, g: number, weeklyMiles: number, w: number): number {
  return w > 0 ? (weeklyVehicleCost + g * weeklyMiles) / w : 0;
}
// Per-mile pay = payout ÷ miles − g (gas only; shares nothing with the per-hour readout except g)
function perMilePay(payout: number, miles: number, g: number): number | null {
  return payout > 0 && miles > 0 ? payout / miles - g : null;
}
// Per-hour pay = payout ÷ job hours − o
function perHourPay(payout: number, minutes: number, o: number): number | null {
  return payout > 0 && minutes > 0 ? payout / (minutes / 60) - o : null;
}

// Per job type: average minutes over `runs` completed runs, and average miles over `mileRuns` runs that have odometer miles.
type RunAvg = { type: string; runs: number; avgMin: number; mileRuns: number; avgMiles: number };
// EXAMPLE DATA: rolling averages per job type (no odometer miles yet).
const SAMPLE_RUNS: RunAvg[] = [
  { type: "Roadie", runs: 12, avgMin: 48, mileRuns: 0, avgMiles: 0 },
  { type: "DoorDash", runs: 30, avgMin: 26, mileRuns: 0, avgMiles: 0 },
  { type: "Favor", runs: 18, avgMin: 41, mileRuns: 0, avgMiles: 0 },
  { type: "Amazon Flex", runs: 5, avgMin: 210, mileRuns: 0, avgMiles: 0 },
];
function addRun(list: RunAvg[], type: string, minutes: number, gigMiles: number | null = null): RunAvg[] {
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
function avgMinutesFor(list: RunAvg[], type: string): number {
  const hit = list.find((r: RunAvg) => r.type === type);
  return hit ? hit.avgMin : 0;
}

type Timer = { id: number; gig: string; type: string; startedAt: number; startOdo: number | null; metAtPickup: boolean; status: "open" | "closed" | "stale"; closedAt: number | null; endOdo: number | null; miles: number | null };
type Loop = { timers: Timer[]; nextId: number; pickId: number | null; adFreeUntil: number | null; closeError: string | null };
type LoopAction =
  | { kind: "activate"; gig: string; type: string; now: number; odo: number | null }
  | { kind: "met"; id: number }
  | { kind: "pick"; id: number }
  | { kind: "cancelPick" }
  | { kind: "closePhoto"; now: number; odo: number | null }
  | { kind: "nextGig"; gig: string; type: string; now: number };
const LOOP_START: Loop = { timers: [], nextId: 1, pickId: null, adFreeUntil: null, closeError: null };

// A completed odometer start/end pair removes ads until the end of that calendar day (local midnight, exclusive).
function endOfDay(now: number): number {
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0).getTime();
}
function isAdFree(until: number | null, now: number): boolean {
  return until !== null && now < until;
}
const ACTIVATE_NOTICE = "Snap your odometer at the start and end of a gig to remove ads for the day. You only need to do it once per day. Doing it more often improves the accuracy of your numbers over time.";
// Done list: open timers where the driver met up at the pickup spot (read from the screenshot).
function doneList(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "open" && t.metAtPickup);
}
// Gig miles = closing odometer − starting odometer; null when either reading is missing or the closing reading is lower.
function gigMilesFromOdo(start: number | null, end: number | null): number | null {
  if (start === null || end === null || end < start) return null;
  return end - start;
}
function photoPairs(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "closed" && t.miles !== null);
}
function newTimer(s: Loop, gig: string, type: string, now: number, odo: number | null): Timer {
  return { id: s.nextId, gig, type, startedAt: now, startOdo: odo, metAtPickup: false, status: "open", closedAt: null, endOdo: null, miles: null };
}
function loopReduce(s: Loop, a: LoopAction): Loop {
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

const DISCLAIMER_INTRO = "These apply only to the per-hour cost estimate, which becomes overhead in the main equation.";
const DISCLAIMER_LINES: string[] = [
  "Assumes a full-time job",
  "No maintenance costs",
  "Personal use of the car not counted",
  "Gig and delivery driving use",
  "Working exactly the hours entered (more hours = lower overhead per hour)",
];
const DISCLAIMER_FOOTER = "This hourly rate undersells by an amount that can't be measured, since upkeep is covered in the daily rental number.";

type FlowNode = { id: string; label: string; role: "pick" | "input" | "derived" | "promo" };
type FlowEdge = { from: string; to: string };
const FLOW: { own: { nodes: FlowNode[]; edges: FlowEdge[] }; rent: { nodes: FlowNode[]; edges: FlowEdge[] } } = {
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
function carMakes(): string[] {
  return Array.from(new Set(SAMPLE_CARS.map((c: SampleCar) => c.make))).sort();
}
function carModels(make: string): string[] {
  return Array.from(new Set(SAMPLE_CARS.filter((c: SampleCar) => c.make === make).map((c: SampleCar) => c.model))).sort();
}
function carYears(make: string, model: string): string[] {
  return Array.from(new Set(SAMPLE_CARS.filter((c: SampleCar) => c.make === make && c.model === model).map((c: SampleCar) => String(c.year)))).sort().reverse();
}
// ==== GIGGITY LOGIC END ====

const MOCK_GIGS = [
  { gig: "Sample Roadie gig", type: "Roadie", minutes: 52 },
  { gig: "Sample DoorDash order", type: "DoorDash", minutes: 24 },
  { gig: "Sample Favor run", type: "Favor", minutes: 38 },
];
const money = (v: number) => (v < 0 ? "−$" : "$") + Math.abs(v).toFixed(2);
const cents = (v: number) => (v < 0 ? "−" : "") + (Math.round(Math.abs(v) * 1000) / 10).toFixed(1) + "¢";
const clock = (ms: number) => { const s = Math.max(Math.floor(ms / 1000), 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

export default function App() {
  const theme = useGrokTheme();
  const [branch, setBranch] = useState<"" | "own" | "rent">("");
  const [year, setYear] = useState<string>("");
  const [make, setMake] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [odo, setOdo] = useState<string>("");
  const [mEdit, setMEdit] = useState<string | null>(null);
  const [mpgEdit, setMpgEdit] = useState<string | null>(null);
  const [gas, setGas] = useState<string>("");
  const [gasDisc, setGasDisc] = useState<string>("");
  const [promo, setPromo] = useState<string>("");
  const [rentTotal, setRentTotal] = useState<string>("");
  const [months, setMonths] = useState<string>("");
  const [weeks, setWeeks] = useState<string>("");
  const [days, setDays] = useState<string>("");
  const [hrsDay, setHrsDay] = useState<string>("");
  const [daysWk, setDaysWk] = useState<string>("");
  const [wTyped, setWTyped] = useState<string>("");
  const [mpd, setMpd] = useState<string>("");
  const [info, setInfo] = useState<boolean>(false);
  const [ack, setAck] = useState<boolean>(false);
  const [payout, setPayout] = useState<string>("");
  const [miles, setMiles] = useState<string>("");
  const [minutes, setMinutes] = useState<string | null>(null);
  const [jobType, setJobType] = useState<string>("Roadie");
  const [runs, setRuns] = useState<RunAvg[]>(SAMPLE_RUNS);
  const [loop, setLoop] = useState<Loop>(LOOP_START);
  const [camera, setCamera] = useState<"" | "start" | "close">("");
  const [gigIdx, setGigIdx] = useState<number>(0);
  const [doneOpen, setDoneOpen] = useState<boolean>(false);
  const [startOdo, setStartOdo] = useState<string>("");
  const [endOdo, setEndOdo] = useState<string>("");
  const [flowView, setFlowView] = useState<"own" | "rent">("own");
  const [now, setNow] = useState<number>(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const car = make && model && year ? findCar(parseNum(year), make, model) : null;
  const models = make ? carModels(make) : [];
  const years = make && model ? carYears(make, model) : [];
  const f = car ? ageMileageFactor(car.year, parseNum(odo), new Date().getFullYear()) : 1;
  const mAuto = car ? maintPerMile(car, f) : 0;
  const m = mEdit !== null ? parseNum(mEdit) : mAuto;
  const mpg = mpgEdit !== null ? parseNum(mpgEdit) : car ? car.mpg : 0;
  const effGas = effectiveGasPrice(parseNum(gas), parseNum(gasDisc));
  const g = gasPerMile(effGas, mpg);
  const c = costPerMile(m, g);
  const rDays = rentalDays(parseNum(months), parseNum(weeks), parseNum(days));
  const r = rentPerDay(parseNum(rentTotal), rDays);
  const hd = parseNum(hrsDay);
  const dw = parseNum(daysWk);
  const wt = parseNum(wTyped);
  const w = hd > 0 && dw > 0 ? weeklyHours(hd, dw) : wt;
  const h = hoursPerDay(hd, dw, wt);
  const milesDay = parseNum(mpd);
  const vDay = vehicleCostPerDay(branch === "rent" ? "rent" : "own", r, m, milesDay);
  const o = overheadPerHour(vDay, g, milesDay, h);
  const avgMin = avgMinutesFor(runs, jobType);
  const minutesStr = minutes !== null ? minutes : avgMin > 0 ? String(Math.round(avgMin)) : "";
  const payTotal = payoutWithPromo(parseNum(payout), parseNum(promo));
  const pm = perMilePay(payTotal, parseNum(miles), g);
  const ph = perHourPay(payTotal, parseNum(minutesStr), o);
  const adFree = isAdFree(loop.adFreeUntil, now);
  const open = loop.timers.filter((t: Timer) => t.status === "open");
  const eligible = doneList(loop);
  const picked = loop.timers.find((t: Timer) => t.id === loop.pickId) ?? null;

  const small = { fontSize: theme.font.label.fontSize, color: theme.text.secondary, margin: "8px 0 0" };
  const stack = { display: "flex", flexDirection: "column" as const, gap: 12 };
  const row = { display: "flex", flexWrap: "wrap" as const, gap: 10, alignItems: "flex-end" as const };
  const resetCar = () => { setMEdit(null); setMpgEdit(null); };

  const chip = (name: string, value: string, formula: string) => (
    <div key={name} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minWidth: 108, padding: "12px 16px", borderRadius: 999, border: `2px solid ${theme.border.focus}`, background: theme.fill.accentSubtle, boxSizing: "border-box" }}>
      <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{name}</div>
      <div style={{ fontSize: theme.font.heading3.fontSize, fontWeight: 600, color: theme.text.primary }}>{value}</div>
      <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.tertiary }}>{formula}</div>
    </div>
  );
  const chips = (items: ReturnType<typeof chip>[]) => <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>{items}</div>;
  const tile = (value: "own" | "rent", title: string, sub: string) => {
    const on = branch === value;
    return (
      <div role="button" tabIndex={0} onClick={() => setBranch(value)}
        style={{ flex: "1 1 140px", minHeight: 84, padding: 16, boxSizing: "border-box", cursor: "pointer", borderRadius: 16, border: `2px solid ${on ? theme.border.focus : theme.border.default}`, background: on ? theme.fill.accentSubtle : "transparent" }}>
        <div style={{ fontSize: theme.font.heading3.fontSize, fontWeight: 600, color: theme.text.primary }}>{title}</div>
        <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{sub}</div>
      </div>
    );
  };
  const box = (children: ReturnType<typeof chip>, dashed: boolean) => (
    <div style={{ border: `${dashed ? "2px dashed" : "1px solid"} ${theme.border.default}`, borderRadius: 12, padding: 16, marginTop: 12 }}>{children}</div>
  );

  const carFields = (withM: boolean) => (
    <div style={stack}>
      <div data-vehicle-entry={withM ? "own" : "rent"} style={stack}>
        <Select label="Make" placeholder="Pick a make" options={carMakes()} value={make} onChange={(v: string) => { setMake(v); setModel(""); setYear(""); resetCar(); }} />
        {make && <Select label="Model" placeholder="Pick a model" options={models} value={model} onChange={(v: string) => { setModel(v); setYear(""); resetCar(); }} />}
        {make && model && <Select label="Year" placeholder="Pick a year" options={years} value={year} onChange={(v: string) => { setYear(v); resetCar(); }} />}
        {year && <Input label="Odometer" value={odo} onChange={(v: string) => setOdo(v)} />}
      </div>
      <div style={row}>
        {withM && <Input label="m ($/mile, editable)" value={mEdit !== null ? mEdit : car ? mAuto.toFixed(4) : ""} onChange={(v: string) => setMEdit(v)} />}
        <Input label="mpg (editable)" value={mpgEdit !== null ? mpgEdit : car ? String(car.mpg) : ""} onChange={(v: string) => setMpgEdit(v)} />
      </div>
      {withM && car && mEdit === null && <p style={small}>{`m = (${car.tco5.toLocaleString()} − ${car.fuel5.toLocaleString()}) ÷ 75,000 + 0.1013 × (f − 1), f = ${f.toFixed(3)}`}</p>}
    </div>
  );
  const gasField = () => (
    <div style={row}>
      <Input label="$g" placeholder="3.09" value={gas} onChange={(v: string) => setGas(v)} />
      <div style={{ paddingBottom: 12, color: theme.text.secondary }}>/gallon</div>
      <Input label="Gas discount ¢/gallon (optional)" value={gasDisc} onChange={(v: string) => setGasDisc(v)} />
      {parseNum(gasDisc) > 0 && parseNum(gas) > 0 && <div style={{ paddingBottom: 12, color: theme.text.secondary }}>{`Effective $g = ${money(effGas)}/gallon`}</div>}
    </div>
  );
  const hoursFields = () => (
    <div style={stack}>
      <div style={row}>
        <Input label="hrs/day" placeholder="8" value={hrsDay} onChange={(v: string) => setHrsDay(v)} />
        <div style={{ paddingBottom: 12, color: theme.text.secondary }}>×</div>
        <Input label="days/week" placeholder="5" value={daysWk} onChange={(v: string) => setDaysWk(v)} />
        <div style={{ paddingBottom: 12, color: theme.text.secondary }}>=</div>
        <Input label="w weekly hours" placeholder="40" value={hd > 0 && dw > 0 ? String(w) : wTyped} onChange={(v: string) => { setWTyped(v); setHrsDay(""); }} />
      </div>
      {chips([chip("hours per day", h > 0 ? h.toFixed(2) : "—", "h"), chip("weekly hours", w > 0 ? String(w) : "—", "w")])}
    </div>
  );
  const milesField = () => <Input label="Miles per day" placeholder="150" value={mpd} onChange={(v: string) => setMpd(v)} />;

  return (
    <Page title="Giggity" summary="Offer calculator prototype for gig drivers: set up your car once, then see per-mile and per-hour pay on every offer." width="column">
      <Section id="start" heading="Start">
        {adFree
          ? <p style={{ ...small, margin: 0 }}>Ad-free today</p>
          : <div style={{ border: `2px dashed ${theme.border.default}`, borderRadius: 12, padding: 14, textAlign: "center", color: theme.text.tertiary, fontSize: theme.font.label.fontSize }}>Ad slot · snap your odometer at the start and end of a gig to remove ads for the day</div>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 16 }}>
          {tile("own", "Own or Finance", "Your own car")}
          {tile("rent", "Rent or Lease", "Rental covers upkeep")}
        </div>
      </Section>

      {branch === "own" && (
        <Section id="own-car" heading="1 · Year, make, model and odometer">
          {carFields(true)}
        </Section>
      )}
      {branch === "own" && (
        <Section id="own-gas" heading="2 · Gas price">
          {gasField()}
        </Section>
      )}
      {branch === "own" && (
        <Section id="own-cost" heading="3 · Cost per mile">
          {chips([chip("maintenance and wear", m > 0 ? cents(m) : "—", "m"), chip("gas cost per mile", g > 0 ? cents(g) : "—", "g = $g ÷ mpg"), chip("cost per mile", m + g > 0 ? cents(c) : "—", "c = m + g")])}
        </Section>
      )}
      {branch === "own" && (
        <Section id="own-timing" heading="4 · Job timing">
          <Text>Minutes per job come from offer screenshots and screen reads, and the rolling average of completed runs fills them in on each offer.</Text>
        </Section>
      )}
      {branch === "own" && (
        <Section id="own-overhead" heading="5 · Miles and hours">
          <div style={stack}>
            {milesField()}
            {hoursFields()}
          </div>
          {chips([chip("per-hour overhead", h > 0 ? money(o) : "—", "o = (m × miles + g × miles) ÷ h")])}
          <p style={small}>{`Vehicle cost per day m × miles = ${money(vDay)}. Daily overhead with gas = ${money(dailyOverhead(vDay, g, milesDay))}.`}</p>
        </Section>
      )}

      {branch === "rent" && (
        <Section id="rent-gas" heading="1 · Gas price">
          {gasField()}
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-car" heading="2 · Make, model, year and odometer">
          {carFields(false)}
          {chips([chip("miles per gallon", mpg > 0 ? String(mpg) : "—", "mpg"), chip("gas cost per mile", g > 0 ? cents(g) : "—", "g = $g ÷ mpg")])}
          <p style={small}>Per-mile overhead for renters is gas only, since the rental covers maintenance.</p>
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-cost" heading="3 · Rental cost">
          <div style={row}>
            <Input label="Total cost $" placeholder="239.46" value={rentTotal} onChange={(v: string) => setRentTotal(v)} />
            <Input label="months" placeholder="0" value={months} onChange={(v: string) => setMonths(v)} />
            <Input label="weeks" placeholder="1" value={weeks} onChange={(v: string) => setWeeks(v)} />
            <Input label="days" placeholder="0" value={days} onChange={(v: string) => setDays(v)} />
          </div>
          {chips([chip("rental cost per day", r > 0 ? money(r) : "—", `r = total ÷ ${rDays || "days"}`)])}
          <p style={small}>A month counts as 30 days and a week as 7.</p>
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-hours" heading="4 · About how many hours are you gonna work per week?">
          {hoursFields()}
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-miles" heading="5 · Miles per day">
          {milesField()}
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-overhead" heading="6 · Per-hour overhead">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
            {chip("per-hour overhead", h > 0 ? money(o) : "—", "o = (r + g × miles) ÷ h")}
            <Button label="ⓘ" onClick={() => setInfo(true)} />
          </div>
          <p style={small}>{`Daily overhead r + g × miles/day = ${money(dailyOverhead(r, g, milesDay))}.`}</p>
          {info && (
            <div role="dialog" style={{ border: `1px solid ${theme.border.strong}`, borderRadius: 16, padding: 16, marginTop: 12, background: theme.bg.elevated }}>
              <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 6 }}>ⓘ Disclaimers</div>
              <div style={{ color: theme.text.primary }}>{DISCLAIMER_INTRO}</div>
              <div style={{ margin: "8px 0" }}>
                {DISCLAIMER_LINES.map((l: string) => <div key={l} data-disclaimer-line="" style={{ color: theme.text.primary, padding: "2px 0" }}>{`• ${l}`}</div>)}
              </div>
              <div style={{ color: theme.text.secondary, fontStyle: "italic" }}>{DISCLAIMER_FOOTER}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
                <Button label="Close" onClick={() => setInfo(false)} />
                <Button label="I got it" variant="primary" onClick={() => { setAck(true); setInfo(false); }} />
              </div>
            </div>
          )}
          {ack && !info && <p style={small}>Disclaimers read.</p>}
        </Section>
      )}

      {branch !== "" && (
        <Section id="offer" heading="Offer calculator">
          <div style={stack}>
            <div style={row}>
              <Input label="Payout $" placeholder="25" value={payout} onChange={(v: string) => setPayout(v)} />
              <Input label="Promo or bonus $ (optional)" value={promo} onChange={(v: string) => setPromo(v)} />
              <Input label="Miles" placeholder="12" value={miles} onChange={(v: string) => setMiles(v)} />
            </div>
            <div style={row}>
              <Select label="Job type" options={runs.map((x: RunAvg) => x.type)} value={jobType} onChange={(v: string) => { setJobType(v); setMinutes(null); }} />
              <Input label="Minutes" placeholder="45" value={minutesStr} onChange={(v: string) => setMinutes(v)} />
            </div>
          </div>
          <Metrics metrics={[
            { value: pm === null ? "—" : `${money(pm)}/mi`, label: "Per-mile pay", detail: "(payout + promo) ÷ miles − g" },
            { value: ph === null ? "—" : `${money(ph)}/hr`, label: "Per-hour pay", detail: "(payout + promo) ÷ job hours − o" },
          ]} />
          <p style={small}>{`g = ${cents(g)}/mi · o = ${money(o)}/hr. The two readouts are separate; they share only g. Minutes prefill from the ${jobType} rolling average.`}</p>
          <Table columns={["Job type", "Runs", "Avg min", "Odo runs", "Avg mi"]} rows={runs.map((x: RunAvg) => [x.type, String(x.runs), x.avgMin.toFixed(1), String(x.mileRuns), x.mileRuns > 0 ? x.avgMiles.toFixed(1) : "—"])} />
          <p style={small}>Rolling average of completed runs: EXAMPLE DATA. Closing a gig in the odometer photo loop adds its minutes and its odometer miles.</p>
        </Section>
      )}

      <Section id="photos" heading="Odometer photo loop">
        <Text>Accurate odometer readings help everyone see real miles per gig. Complete one odometer start and end pair for a day without ads, or pay to remove ads.</Text>
        <div style={{ ...row, marginTop: 12 }}>
          <Select label="Next gig (from screenshot)" options={MOCK_GIGS.map((x: { gig: string }, i: number) => ({ value: String(i), label: x.gig }))} value={String(gigIdx)} onChange={(v: string) => setGigIdx(parseInt(v, 10))} />
          <Button label="Activate" variant="primary" onClick={() => { setCamera("start"); setDoneOpen(false); }} />
        </div>
        {camera === "start" && box(
          <div>
            <div style={{ height: 120, borderRadius: 8, background: theme.bg.subtle, display: "flex", alignItems: "center", justifyContent: "center", color: theme.text.tertiary }}>Camera · odometer (mock)</div>
            <p data-activate-notice="" style={small}>{ACTIVATE_NOTICE}</p>
            <div style={{ marginTop: 12 }}>
              <Input label="Starting odometer reading (mock)" placeholder="37218" value={startOdo} onChange={(v: string) => setStartOdo(v)} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
              <Button label="Snap odometer photo" variant="primary" disabled={parseNum(startOdo) <= 0} onClick={() => { const x = MOCK_GIGS[gigIdx]; setLoop(loopReduce(loop, { kind: "activate", gig: x.gig, type: x.type, now: Date.now(), odo: parseNum(startOdo) })); setStartOdo(""); setCamera(""); }} />
              <Button label="Cancel" onClick={() => setCamera("")} />
            </div>
          </div>, true)}
        {loop.timers.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <Table columns={["Gig", "Timer", "Odo start", "Odo end", "Miles", "Pickup", "Status"]} rows={loop.timers.map((t: Timer) => [
              t.gig,
              t.status === "open" ? clock(now - t.startedAt) : clock((t.closedAt ?? t.startedAt) - t.startedAt),
              t.startOdo !== null ? t.startOdo.toLocaleString() : "—",
              t.endOdo !== null ? t.endOdo.toLocaleString() : "—",
              t.miles !== null ? t.miles.toLocaleString() : "—",
              t.metAtPickup ? "Met" : t.status === "open" ? <Button label="Met (screenshot)" onClick={() => setLoop(loopReduce(loop, { kind: "met", id: t.id }))} /> : "—",
              t.status === "closed" ? { text: "Closed", tone: "success" } : t.status === "stale" ? "Stale, skipped" : "Open",
            ])} />
          </div>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
          <Button label="Done with gig" onClick={() => { setDoneOpen(true); setCamera(""); }} disabled={open.length === 0} />
          <Button label="Next gig starts" onClick={() => { const i = (gigIdx + 1) % MOCK_GIGS.length; const x = MOCK_GIGS[i]; setGigIdx(i); setLoop(loopReduce(loop, { kind: "nextGig", gig: x.gig, type: x.type, now: Date.now() })); setDoneOpen(false); }} />
        </div>
        {doneOpen && !picked && box(
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 8 }}>Open timers, met at pickup</div>
            {eligible.length > 0
              ? <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>{eligible.map((t: Timer) => <Button key={t.id} label={t.gig} onClick={() => setLoop(loopReduce(loop, { kind: "pick", id: t.id }))} />)}</div>
              : <div style={{ color: theme.text.secondary }}>Only gigs where you met up at the pickup spot show here.</div>}
          </div>, false)}
        {picked && box(
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 8 }}>{`Close out: ${picked.gig}`}</div>
            <div style={{ height: 120, borderRadius: 8, background: theme.bg.subtle, display: "flex", alignItems: "center", justifyContent: "center", color: theme.text.tertiary }}>Camera · odometer (mock)</div>
            <p style={small}>{picked.startOdo !== null ? `Starting odometer: ${picked.startOdo.toLocaleString()}` : "No starting odometer for this gig, so its miles can't be worked out."}</p>
            <div style={{ marginTop: 12 }}>
              <Input label="Closing odometer reading (mock)" placeholder="37230" value={endOdo} onChange={(v: string) => setEndOdo(v)} />
            </div>
            {loop.closeError && <p style={{ ...small, color: theme.text.danger }}>{loop.closeError}</p>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
              <Button label="Snap closing odometer photo" variant="primary" disabled={parseNum(endOdo) <= 0} onClick={() => {
                const next = loopReduce(loop, { kind: "closePhoto", now: Date.now(), odo: parseNum(endOdo) });
                setLoop(next);
                if (next.closeError) return;
                const closed = next.timers.find((t: Timer) => t.id === picked.id);
                const x = MOCK_GIGS.find((y: { gig: string }) => y.gig === picked.gig);
                setRuns(addRun(runs, picked.type, x ? x.minutes : 0, closed ? closed.miles : null));
                setEndOdo(""); setDoneOpen(false);
              }} />
              <Button label="Cancel" onClick={() => setLoop(loopReduce(loop, { kind: "cancelPick" }))} />
            </div>
          </div>, true)}
        <p style={small}>{`Skip the Done tap on stale gigs: the next gig's timer starts on its own and the stale one is left out. Gigs with odometer miles: ${photoPairs(loop).length}.`}</p>
      </Section>

      {branch !== "" && (
        <Section id="flow" heading="How the numbers connect" collapsible defaultOpen={false} actions={<Segmented options={[{ value: "own", label: "Own" }, { value: "rent", label: "Rent" }]} value={flowView} onChange={(v: "own" | "rent") => setFlowView(v)} />}>
          <Diagram direction="vertical" nodes={FLOW[flowView].nodes.map((n: FlowNode) => ({ id: n.id, label: n.role === "promo" ? `★ ${n.label}` : n.label, kind: n.role === "pick" ? "terminal" : "box", series: n.role === "derived" ? 1 : n.role === "promo" ? 2 : undefined }))} edges={FLOW[flowView].edges} />
        </Section>
      )}

      <Section id="reference" heading="Reference">
        <Callout lead="Missing data: real miles per gig by car." tone="info">Nobody publishes it. Giggity collects it from the Activate and Done odometer photos, and gas cost per gig follows from the $g price and mpg.</Callout>
        <Table columns={["App", "Gridwise 2025 $/hr"]} rows={[["Walmart Spark", "$26.35"], ["Uber", "$23.88"], ["Amazon Flex", "$22.60"], ["DoorDash", "$12.43"], ["Roadie", "Not in main table"]]} />
        <p style={small}>Gross, tips included, per active hour. Roadie: $13.84 in a Gridwise blog post, $9.66 from Solo for 2026. Company figures run higher.</p>
      </Section>
    </Page>
  );
}

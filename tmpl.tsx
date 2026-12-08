import { Page, Section, Text, Properties, Select, Button, Input, LinkCards, useState, useGrokTheme } from "grok/canvas";

type Src = { title: string; site: string; href: string };
type Gig = { id: string; name: string; mphLow: number; mphHigh: number; note: string; sources: Src[]; dailyMiles: number | null };
type Car = { id: string; name: string; mpg: number; epaId: number; epaDesc: string; tco: number; fuel: number; trim: string; basis: string; edmunds: string };

const S_GRIDWISE_FLEX: Src = { title: "How Much Do Amazon Flex Drivers Make? (2025 data, 500k+ drivers)", site: "Gridwise", href: "https://gridwise.io/blog/how-much-do-amazon-flex-drivers-make" };
const S_SOLO_SPARK: Src = { title: "Walmart Spark Driver Pay 2026: $15 Per Delivery, $21/hr Average", site: "Solo", href: "https://www.worksolo.com/blog/how-much-does-walmart-spark-pay" };
const S_SOLO_INSTACART: Src = { title: "How Much Do Instacart Shoppers Actually Make in 2026?", site: "Solo", href: "https://www.worksolo.com/blog/how-much-do-instacart-shoppers-make" };
const S_SOLO_VS: Src = { title: "Instacart vs. DoorDash for Drivers: Which Pays Better in 2026?", site: "Solo", href: "https://www.worksolo.com/blog/instacart-vs-doordash-driver-pay" };
const S_PAYUP: Src = { title: "Delivering Inequality: What Instacart really pays (2019)", site: "#PayUp", href: "https://payup.wtf/instacart/delivering-inequality" };
const S_EPA: Src = { title: "Fuel Economy Data (vehicles.csv, EPA combined MPG)", site: "fueleconomy.gov (U.S. EPA and DOE)", href: "https://www.fueleconomy.gov/feg/download.shtml" };
const S_EDMUNDS: Src = { title: "True Cost to Own: how it is calculated", site: "Edmunds", href: "https://www.edmunds.com/tco.html" };

const GIGS: Gig[] = [
  {
    id: "flex", name: "Amazon Flex", mphLow: 20, mphHigh: 37, dailyMiles: 275,
    note: "Derived from two published numbers: Gridwise says Flex routes cover 80 to 150 miles per block and a block takes about 4 hours on average. 80 ÷ 4 = 20 and 150 ÷ 4 = 37.5, shown as 20 to 37 miles per hour.",
    sources: [S_GRIDWISE_FLEX],
  },
  {
    id: "spark", name: "Walmart Spark", mphLow: 25.8, mphHigh: 25.8, dailyMiles: null,
    note: "Published figure: Solo reports 25.8 miles driven per hour worked (January to June 2026, drivers who logged 10+ hours).",
    sources: [S_SOLO_SPARK],
  },
  {
    id: "instacart", name: "Instacart", mphLow: 11, mphHigh: 11, dailyMiles: null,
    note: "Published figure: Solo reports about 11 miles per hour worked among members with mileage tracking on (first half of 2026). A 2019 #PayUp study of Instacart workers found 11.4 miles per active hour.",
    sources: [S_SOLO_INSTACART, S_PAYUP],
  },
  {
    id: "doordash", name: "DoorDash", mphLow: 7, mphHigh: 7, dailyMiles: null,
    note: "Published figure: Solo reports 7 miles driven per hour for DoorDash (first half of 2026, drivers with mileage tracking on who also ran Instacart that week).",
    sources: [S_SOLO_VS],
  },
  { id: "custom", name: "No company, use my own miles", mphLow: 20, mphHigh: 37, dailyMiles: null, note: "", sources: [] },
];
const ALL_SOURCES: Src[] = [S_GRIDWISE_FLEX, S_SOLO_SPARK, S_SOLO_INSTACART, S_SOLO_VS, S_PAYUP, S_EPA, S_EDMUNDS];
const HOURS = [4, 6, 8, 10, 12, 14];
const EDM_MILES = 75000;
const epaUrl = (id: number) => "https://www.fueleconomy.gov/feg/Find.do?action=sbs&id=" + id;

// Published per-model figures. tco and fuel are Edmunds' 5-year True Cost to Own totals for the named trim
// (15,000 miles a year). MPG is the EPA combined figure on fueleconomy.gov for the same configuration.
const CARS: Car[] = [
  { id: "accord", name: "2025 Honda Accord LX", mpg: 32, epaId: 48504, epaDesc: "1.5L turbo, CVT, FWD", tco: 36069, fuel: 9785, trim: "LX 4dr Sedan (1.5L 4cyl Turbo CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/honda/accord/2025/cost-to-own/" },
  { id: "camry", name: "2025 Toyota Camry LE (hybrid)", mpg: 51, epaId: 48032, epaDesc: "2.5L hybrid, FWD", tco: 32111, fuel: 6104, trim: "LE 4dr Sedan (2.5L 4cyl gas/electric hybrid CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/toyota/camry/2025/cost-to-own/" },
  { id: "civic", name: "2025 Honda Civic LX", mpg: 36, epaId: 48016, epaDesc: "2.0L, CVT, FWD", tco: 32871, fuel: 8701, trim: "LX 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/honda/civic/2025/cost-to-own/" },
  { id: "crv", name: "2025 Honda CR-V LX", mpg: 30, epaId: 47949, epaDesc: "1.5L turbo, CVT, FWD", tco: 40433, fuel: 10433, trim: "LX 4dr SUV (1.5L 4cyl Turbo CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/honda/cr-v/2025/cost-to-own/" },
  { id: "corolla", name: "2025 Toyota Corolla LE", mpg: 35, epaId: 48493, epaDesc: "2.0L, CVT, FWD", tco: 33274, fuel: 8952, trim: "LE 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/toyota/corolla/2025/cost-to-own/" },
  { id: "elantra", name: "2025 Hyundai Elantra SE", mpg: 36, epaId: 48020, epaDesc: "2.0L, CVT with Stop-Start, FWD", tco: 31135, fuel: 8701, trim: "SE 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/hyundai/elantra/2025/cost-to-own/" },
  { id: "forte", name: "2024 Kia Forte LX", mpg: 34, epaId: 47079, epaDesc: "2.0L, CVT, FWD (Forte FE)", tco: 34442, fuel: 9202, trim: "LX 4dr Sedan (2.0L 4cyl CVT)", basis: "2024 model; Edmunds has no 2025 Forte page and prices the 2024 as a used car", edmunds: "https://www.edmunds.com/kia/forte/2024/cost-to-own/" },
  { id: "prius", name: "2025 Toyota Prius LE", mpg: 57, epaId: 48861, epaDesc: "2.0L hybrid, FWD", tco: 33007, fuel: 5488, trim: "LE 4dr Hatchback (2.0L 4cyl gas/electric hybrid CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/toyota/prius/2025/cost-to-own/" },
  { id: "rav4", name: "2025 Toyota RAV4 LE", mpg: 30, epaId: 48910, epaDesc: "2.5L, 8-speed auto, FWD", tco: 39460, fuel: 10433, trim: "LE 4dr SUV (2.5L 4cyl 8A)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/toyota/rav4/2025/cost-to-own/" },
  { id: "sentra", name: "2025 Nissan Sentra S", mpg: 34, epaId: 48500, epaDesc: "2.0L, CVT, FWD", tco: 34747, fuel: 9202, trim: "S 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/nissan/sentra/2025/cost-to-own/" },
  { id: "versa", name: "2025 Nissan Versa S", mpg: 35, epaId: 48597, epaDesc: "1.6L, CVT, FWD", tco: 33015, fuel: 8952, trim: "S 4dr Sedan (1.6L 4cyl CVT)", basis: "2025 model, new", edmunds: "https://www.edmunds.com/nissan/versa/2025/cost-to-own/" },
];
const carCpm = (c: Car) => (c.tco - c.fuel) / EDM_MILES;

// EPA vehicles.csv, model years 2012 to 2026, gasoline cars and non-plug-in hybrids only.
// EPA[year][make][model] = list of (combined mpg * 10000 + index into EPA_DESC).
const EPA_DESC: string[] = __DESCS__;
const EPA: { [year: string]: { [make: string]: { [model: string]: number[] } } } = __EPA__;

const money = (v: number) => (v < 0 ? "-$" : "$") + Math.abs(v).toFixed(2);
const mi = (v: number) => (Math.round(v * 10) / 10).toString();
const cents = (v: number) => (Math.round(v * 1000) / 10).toString() + "¢";

function Slider(props: { label: string; value: number; min: number; max: number; step: number; show: (v: number) => string; onChange: (v: number) => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ flex: "1 1 200px", minWidth: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: theme.font.label.fontSize }}>
        <span style={{ color: theme.text.secondary }}>{props.label}</span>
        <span style={{ color: theme.text.primary, fontWeight: 600 }}>{props.show(props.value)}</span>
      </div>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e: { target: { value: string } }) => props.onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: theme.dataviz.categorical[0] }}
        aria-label={props.label}
      />
    </div>
  );
}

const ITEM_H = 36;
function HourSpinner(props: { value: number | null; onChange: (v: number) => void }) {
  const theme = useGrokTheme();
  const items: (number | null)[] = [null, ...Array.from({ length: 16 }, (_: unknown, i: number) => i + 1)];
  const target = props.value === null ? 0 : props.value * ITEM_H;
  return (
    <div style={{ position: "relative", width: 72, height: ITEM_H * 3, border: `1px solid ${theme.border.default}`, borderRadius: 10, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: ITEM_H, height: ITEM_H, background: theme.fill.accentSubtle, pointerEvents: "none" }} />
      <div
        aria-label="Hours worked"
        ref={(el: any) => { if (el && Math.abs(el.scrollTop - target) > 20) el.scrollTop = target; }}
        onScroll={(e: any) => { const i = Math.round(e.currentTarget.scrollTop / ITEM_H); if (i >= 1 && i <= 16 && i !== props.value) props.onChange(i); }}
        style={{ position: "relative", height: "100%", overflowY: "scroll", scrollSnapType: "y mandatory", scrollbarWidth: "none" }}
      >
        <div style={{ height: ITEM_H }} />
        {items.map((n: number | null, i: number) => (
          <div
            key={i}
            onClick={(e: any) => e.currentTarget.parentElement.scrollTo({ top: i * ITEM_H, behavior: "smooth" })}
            style={{ height: ITEM_H, lineHeight: ITEM_H + "px", textAlign: "center", scrollSnapAlign: "center", cursor: "pointer", fontWeight: n === props.value ? 700 : 400, color: n === props.value ? theme.text.primary : theme.text.secondary }}
          >
            {n === null ? "–" : n}
          </div>
        ))}
        <div style={{ height: ITEM_H }} />
      </div>
    </div>
  );
}

function Tool() {
  const theme = useGrokTheme();
  const [carPick, setCarPick] = useState<string>("");
  const [mpgText, setMpgText] = useState<string>("");
  const [cpmText, setCpmText] = useState<string>("");
  const [luYear, setLuYear] = useState<string>("");
  const [luMake, setLuMake] = useState<string>("");
  const [luModel, setLuModel] = useState<string>("");
  const [luVar, setLuVar] = useState<string>("");
  const [car, setCar] = useState<"" | "own" | "rent">("");
  const [gigId, setGigId] = useState<string>("");
  const gig = (GIGS.find((g: Gig) => g.id === gigId) ?? GIGS[0]) as Gig;
  const hasGig = gigId !== "";
  const pickGig = (v: string) => { setGigId(v); const g = GIGS.find((x: Gig) => x.id === v) as Gig; setMLo(g.mphLow); setMHi(g.mphHigh); };
  const mode = car === "own" ? "permile" : "rental";
  const [total, setTotal] = useState<number>(239);
  const [days, setDays] = useState<number>(7);
  const [cpm, setCpm] = useState<number>(0.3);
  const [gas, setGas] = useState<number>(2.75);
  const [mLo, setMLo] = useState<number>(gig.mphLow);
  const [mHi, setMHi] = useState<number>(gig.mphHigh);
  const [payType, setPayType] = useState<string>("");
  const [tAmt, setTAmt] = useState<string>("");
  const [tHrs, setTHrs] = useState<string>("");
  const [oAmt, setOAmt] = useState<string>("");
  const [oNum, setONum] = useState<string>("");
  const [oHrs, setOHrs] = useState<string>("");
  const [avgText, setAvgText] = useState<string>("");
  const num = (s: string) => { const n = parseFloat(s); return isFinite(n) && n > 0 ? n : 0; };
  const pay = payType === "time" ? (num(tHrs) ? num(tAmt) / num(tHrs) : 0) : payType === "orders" ? (num(oHrs) ? num(oAmt) / num(oHrs) : 0) : payType === "avg" ? num(avgText) : 0;
  const [hours, setHours] = useState<number>(8);
  const [dpw, setDpw] = useState<string>("5");
  const daysWk = parseInt(dpw, 10);
  const [loText, setLoText] = useState<string>("");
  const [hiText, setHiText] = useState<string>("");
  const [done, setDone] = useState<{ [k: string]: boolean }>({});
  const mark = (k: string) => setDone((d: { [k: string]: boolean }) => ({ ...d, [k]: true }));
  const isCustom = gigId === "custom";
  const typed = (s: string, fallback: number) => { const n = parseFloat(s); return isFinite(n) && n >= 0 ? n : fallback; };

  // car section
  const listed = CARS.find((c: Car) => c.id === carPick) ?? null;
  const ownEntry = carPick === "own";
  const mpg = listed ? listed.mpg : ownEntry ? num(mpgText) : 0;
  const carReady = mpg > 0;
  const pickCar = (v: string) => {
    setCarPick(v);
    const c = CARS.find((x: Car) => x.id === v);
    if (c) { setCpm(Math.round(carCpm(c) * 10000) / 10000); mark("cpm"); }
  };
  const ownCpmOk = cpmText.trim() !== "" && isFinite(parseFloat(cpmText)) && parseFloat(cpmText) >= 0;
  const effCpm = ownEntry ? typed(cpmText, 0) : cpm;
  const cpmReady = ownEntry ? ownCpmOk : !!done.cpm;
  const luYears = Object.keys(EPA).sort().reverse();
  const luMakes = luYear ? Object.keys(EPA[luYear] ?? {}).sort() : [];
  const luModels = luYear && luMake ? Object.keys((EPA[luYear] ?? {})[luMake] ?? {}).sort() : [];
  const luList: number[] = luYear && luMake && luModel ? ((((EPA[luYear] ?? {})[luMake] ?? {})[luModel] ?? []) as number[]).slice().sort((a: number, b: number) => (EPA_DESC[a % 10000] < EPA_DESC[b % 10000] ? -1 : 1)) : [];
  const pickLuModel = (v: string) => {
    setLuModel(v); setLuVar("");
    const l = (((EPA[luYear] ?? {})[luMake] ?? {})[v] ?? []) as number[];
    if (l.length === 1) setMpgText(String(Math.floor(l[0] / 10000)));
  };

  const daily = total / days;
  const effLo = isCustom ? typed(loText, mLo) : mLo;
  const effHi = isCustom ? Math.max(typed(hiText, typed(loText, mHi)), effLo) : mHi;
  const gasPerMile = carReady ? gas / mpg : 0;
  const calc = (h: number) => {
    const gLo = effLo * gasPerMile;
    const gHi = effHi * gasPerMile;
    const carLo = mode === "rental" ? daily / h : effLo * effCpm;
    const carHi = mode === "rental" ? daily / h : effHi * effCpm;
    return { gLo, gHi, carLo, carHi, lo: carLo + gLo, hi: carHi + gHi };
  };
  const showPay = pay > 0;
  const mphReady = isCustom ? loText.trim() !== "" : hasGig;
  const showWk = mode === "rental";
  const payReady = pay > 0 && (payType !== "orders" || num(oNum) > 0);
  const ready = carReady && payReady && mphReady && (!showWk || dpw !== "") && !!done.gas && !!done.hours && (mode === "rental" ? !!done.total && !!done.days : cpmReady);
  const fin = calc(hours);
  const rows = HOURS.includes(hours) ? HOURS : [...HOURS, hours].sort((a: number, b: number) => a - b);

  const rowStyle = (active: boolean) => ({
    display: "grid",
    gridTemplateColumns: "60px " + Array(2 + (showWk ? 1 : 0) + (showPay ? 1 : 0)).fill("1fr").join(" "),
    gap: 8,
    padding: "10px 8px",
    borderTop: `1px solid ${theme.border.subtle}`,
    cursor: "pointer",
    background: active ? theme.fill.accentSubtle : "transparent",
    color: theme.text.primary,
    fontSize: theme.font.table.fontSize,
  });
  const right = { textAlign: "right" as const };
  const wrap = { display: "flex", flexWrap: "wrap" as const, gap: 16, marginBottom: 14 };
  const small = { color: theme.text.secondary, fontSize: theme.font.label.fontSize };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Select
          label="Your car"
          placeholder="Select one"
          options={[...CARS.map((c: Car) => ({ value: c.id, label: c.name })), { value: "own", label: "Enter your own" }]}
          value={carPick}
          onChange={pickCar}
        />
      </div>

      {listed && (
        <div style={{ marginBottom: 16 }}>
          <Properties
            items={[
              { label: "EPA combined MPG", value: `${listed.mpg} mpg (${listed.epaDesc})` },
              { label: "Cost per mile, not gas", value: `${cents(carCpm(listed))} (used in Own mode)` },
              { label: "How it is figured", value: `Edmunds 5-year True Cost to Own ${money(listed.tco)} for the ${listed.trim}, minus its ${money(listed.fuel)} fuel line = ${money(listed.tco - listed.fuel)}, divided by ${EDM_MILES.toLocaleString()} miles (15,000 a year for 5 years)` },
              { label: "What it includes", value: "Depreciation, financing interest, insurance, taxes and fees, maintenance and repairs, with 10% down and a 60-month loan. It leaves out gas, which this tool adds from your MPG." },
              { label: "Basis", value: listed.basis },
            ]}
          />
          <LinkCards
            links={[
              { title: `${listed.name.split(" ").slice(0, 3).join(" ")} True Cost to Own`, site: "Edmunds", href: listed.edmunds },
              { title: `EPA combined MPG for this configuration (id ${listed.epaId})`, site: "fueleconomy.gov", href: epaUrl(listed.epaId) },
            ]}
          />
          <div style={{ ...small, marginTop: 6 }}>Edmunds' own fuel line matches this EPA MPG for the trim, which is how the trim and the MPG were paired.</div>
        </div>
      )}

      {ownEntry && (
        <div style={{ marginBottom: 16 }}>
          <div style={wrap}>
            <div style={{ flex: "1 1 140px" }}><Input label="MPG (required)" type="number" placeholder="e.g. 30" value={mpgText} onChange={(v: string) => setMpgText(v)} /></div>
            <div style={{ flex: "1 1 140px" }}><Input label="Cost per mile, not gas ($, needed for Own)" type="number" placeholder="e.g. 0.32" value={cpmText} onChange={(v: string) => setCpmText(v)} /></div>
          </div>
          <div style={{ ...small, marginBottom: 8 }}>Not sure of your MPG? Look it up in the EPA's fuel economy data (model years 2012 to 2026, gasoline and regular hybrids). Picking a car fills the MPG box above.</div>
          <div style={wrap}>
            <div style={{ flex: "1 1 120px" }}><Select label="Year" placeholder="Year" options={luYears.map((y: string) => ({ value: y, label: y }))} value={luYear} onChange={(v: string) => { setLuYear(v); setLuMake(""); setLuModel(""); setLuVar(""); }} /></div>
            {luYear !== "" && <div style={{ flex: "1 1 160px" }}><Select label="Make" placeholder="Make" options={luMakes.map((m: string) => ({ value: m, label: m }))} value={luMake} onChange={(v: string) => { setLuMake(v); setLuModel(""); setLuVar(""); }} /></div>}
            {luMake !== "" && <div style={{ flex: "1 1 200px" }}><Select label="Model" placeholder="Model" options={luModels.map((m: string) => ({ value: m, label: m }))} value={luModel} onChange={pickLuModel} /></div>}
            {luList.length > 1 && <div style={{ flex: "1 1 240px" }}><Select label="Engine and transmission" placeholder="Select one" options={luList.map((p: number, i: number) => ({ value: String(i), label: `${Math.floor(p / 10000)} mpg, ${EPA_DESC[p % 10000]}` }))} value={luVar} onChange={(v: string) => { setLuVar(v); setMpgText(String(Math.floor(luList[parseInt(v, 10)] / 10000))); }} /></div>}
          </div>
        </div>
      )}

      {carReady && <div style={{ marginBottom: 16 }}>
        <Select label="Pick a gig" placeholder="Select one" options={GIGS.map((g: Gig) => ({ value: g.id, label: g.name }))} value={gigId} onChange={pickGig} />
      </div>}

      {carReady && hasGig && <div style={{ marginBottom: 16 }}>
        <Select
          label="Your car situation"
          placeholder="Select one"
          options={[{ value: "own", label: "Own (including financed)" }, { value: "rent", label: "Rent/Lease" }]}
          value={car}
          onChange={(v: string) => setCar(v as "own" | "rent")}
        />
      </div>}

      {carReady && hasGig && car !== "" && (
        <div>
          {showWk && <div style={{ marginBottom: 12 }}>
            <Select label="Days per week" options={[1, 2, 3, 4, 5, 6, 7].map((n: number) => ({ value: String(n), label: String(n) }))} value={dpw} onChange={(v: string) => setDpw(v)} />
          </div>}

          {mode === "rental" ? (
            <div>
              <div style={wrap}>
                <Slider label="Rental total paid" value={total} min={0} max={1000} step={1} show={(v: number) => (done.total ? "$" + v : "not set")} onChange={(v: number) => { setTotal(v); mark("total"); }} />
                <Slider label="Rental days" value={days} min={1} max={30} step={1} show={(v: number) => (done.days ? v + (v === 1 ? " day" : " days") : "not set")} onChange={(v: number) => { setDays(v); mark("days"); }} />
              </div>
              <div style={{ ...small, marginTop: -6, marginBottom: 14 }}>{done.total && done.days ? `Daily rental: ${money(daily)}` : "Move both sliders to set your rental"}</div>
            </div>
          ) : ownEntry ? (
            <div style={{ ...small, marginBottom: 14 }}>{ownCpmOk ? `Car cost per mile (not gas): ${cents(effCpm)}, from the box above` : "Type your car cost per mile (not gas) in the box above"}</div>
          ) : (
            <div>
              <div style={wrap}>
                <Slider label="Car cost per mile (not gas)" value={cpm} min={0} max={1} step={0.01} show={(v: number) => (done.cpm ? cents(v) : "not set")} onChange={(v: number) => { setCpm(v); mark("cpm"); }} />
              </div>
              {listed && <div style={{ ...small, marginTop: -6, marginBottom: 14 }}>Set to {cents(carCpm(listed))} from the Edmunds figure for your car. Move the slider to change it.</div>}
            </div>
          )}

          <div style={wrap}>
            <Slider label="Gas price" value={gas} min={2} max={5} step={0.05} show={(v: number) => (done.gas ? "$" + v.toFixed(2) + "/gal" : "not set")} onChange={(v: number) => { setGas(v); mark("gas"); }} />
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 14, color: theme.text.primary, fontSize: theme.font.heading3.fontSize }}>
            <span>If I work</span>
            <HourSpinner value={done.hours ? hours : null} onChange={(v: number) => { setHours(v); mark("hours"); }} />
            <span>hours with</span>
            <div style={{ flex: "1 1 200px", minWidth: 180 }}>
              <Select label="Gig company" placeholder="Select one" options={GIGS.map((g: Gig) => ({ value: g.id, label: g.name }))} value={gigId} onChange={pickGig} />
            </div>
          </div>

          {!isCustom && (
            <div style={{ marginBottom: 14 }}>
              <Text>{gig.note}</Text>
              {gig.sources.map((s: Src) => (
                <Text key={s.href}>{`Source: ${s.site}, ${s.title} ${s.href}`}</Text>
              ))}
            </div>
          )}

          {gig.dailyMiles !== null && (
            <div style={{ textAlign: "center", margin: "6px 0 14px" }}>
              <div style={{ fontWeight: 600, fontSize: theme.font.heading3.fontSize, color: theme.text.primary }}>{gig.dailyMiles} average</div>
              <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize }}>miles per day, Thomas's own figure (no published source)</div>
            </div>
          )}

          {isCustom ? (
            <div style={wrap}>
              <div style={{ flex: "1 1 140px" }}>
                <Input label="My miles per hour, low" type="number" placeholder="e.g. 22" value={loText} onChange={(v: string) => setLoText(v)} />
              </div>
              <div style={{ flex: "1 1 140px" }}>
                <Input label="My miles per hour, high (optional)" type="number" placeholder="same as low if blank" value={hiText} onChange={(v: string) => setHiText(v)} />
              </div>
            </div>
          ) : (
            <div style={wrap}>
              <Slider label={`Miles per hour, low (${gig.name} published ${mi(gig.mphLow)})`} value={mLo} min={0} max={60} step={0.1} show={(v: number) => mi(v) + " mi/hr"} onChange={(v: number) => { setMLo(v); if (v > mHi) setMHi(v); }} />
              <Slider label={`Miles per hour, high (${gig.name} published ${mi(gig.mphHigh)})`} value={mHi} min={0} max={60} step={0.1} show={(v: number) => mi(v) + " mi/hr"} onChange={(v: number) => { setMHi(v); if (v < mLo) setMLo(v); }} />
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <Select
              label="Type of pay"
              placeholder="Select one"
              options={[{ value: "time", label: "Time guarantee" }, { value: "orders", label: "Orders guarantee" }, { value: "avg", label: "Average pay per hour" }]}
              value={payType}
              onChange={(v: string) => setPayType(v)}
            />
          </div>
          {payType === "time" && (
            <div style={wrap}>
              <div style={{ flex: "1 1 140px" }}><Input label="Guaranteed amount ($)" type="number" placeholder="e.g. 72" value={tAmt} onChange={(v: string) => setTAmt(v)} /></div>
              <div style={{ flex: "1 1 140px" }}><Input label="Block length (hours)" type="number" placeholder="e.g. 4" value={tHrs} onChange={(v: string) => setTHrs(v)} /></div>
            </div>
          )}
          {payType === "orders" && (
            <div style={wrap}>
              <div style={{ flex: "1 1 140px" }}><Input label="Guaranteed amount ($)" type="number" placeholder="e.g. 50" value={oAmt} onChange={(v: string) => setOAmt(v)} /></div>
              <div style={{ flex: "1 1 140px" }}><Input label="Number of orders" type="number" placeholder="e.g. 5" value={oNum} onChange={(v: string) => setONum(v)} /></div>
              <div style={{ flex: "1 1 140px" }}><Input label="Hours to finish them" type="number" placeholder="e.g. 2.5" value={oHrs} onChange={(v: string) => setOHrs(v)} /></div>
            </div>
          )}
          {payType === "avg" && (
            <div style={wrap}>
              <div style={{ flex: "1 1 140px" }}><Input label="Average pay per hour ($)" type="number" placeholder="e.g. 22" value={avgText} onChange={(v: string) => setAvgText(v)} /></div>
            </div>
          )}
          {payType !== "" && pay > 0 && (
            <div style={{ ...small, marginTop: -6, marginBottom: 14 }}>
              {payType === "orders" && num(oNum) ? `${money(num(oAmt) / num(oNum))} per order, ` : ""}{`${money(pay)} per hour`}
            </div>
          )}

          {ready ? (<div>
          <div style={{ ...rowStyle(false), cursor: "default", color: theme.text.secondary, borderTop: "none", fontSize: theme.font.label.fontSize }}>
            <div>Hours</div>
            <div style={right}>Cost per hour</div>
            <div style={right}>Cost per day</div>
            {showWk && <div style={right}>Cost per week ({daysWk} days)</div>}
            {showPay && <div style={right}>You keep per hour</div>}
          </div>
          {rows.map((h: number) => {
            const c = calc(h);
            const active = hours === h;
            return (
              <div key={h}>
                <div style={rowStyle(active)} onClick={() => { if (h >= 1 && h <= 16) setHours(h); }}>
                  <div style={{ fontWeight: 600 }}>{h} hrs</div>
                  <div style={right}>{money(c.lo)}–{money(c.hi)}</div>
                  <div style={right}>{money(c.lo * h)}–{money(c.hi * h)}</div>
                  {showWk && <div style={right}>{money(c.lo * h * daysWk)}–{money(c.hi * h * daysWk)}</div>}
                  {showPay && <div style={right}>{money(pay - c.hi)}–{money(pay - c.lo)}</div>}
                </div>
                {active && (
                  <div style={{ padding: "8px 8px 14px" }}>
                    <Properties
                      items={[
                        mode === "rental"
                          ? { label: "Rental share per hour", value: `${money(c.carLo)} (${money(daily)} ÷ ${h} hrs)` }
                          : { label: "Car cost per hour", value: `${money(c.carLo)}–${money(c.carHi)} (${cents(effCpm)}/mi × ${mi(effLo)}–${mi(effHi)} mi)` },
                        { label: "Gas low per hour", value: `${money(c.gLo)} (${mi(effLo)} mi/hr at ${mpg} mpg)` },
                        { label: "Gas high per hour", value: `${money(c.gHi)} (${mi(effHi)} mi/hr at ${mpg} mpg)` },
                        { label: "Total per hour", value: `${money(c.lo)}–${money(c.hi)}` },
                        { label: "Total per day", value: `${money(c.lo * h)}–${money(c.hi * h)}` },
                        ...(showWk ? [{ label: "Total per week", value: `${money(c.lo * h * daysWk)}–${money(c.hi * h * daysWk)} (${daysWk} days)` }] : []),
                        ...(showPay ? [{ label: "You keep per hour", value: `${money(pay - c.hi)}–${money(pay - c.lo)} out of ${money(pay)}` }] : []),
                      ]}
                    />
                  </div>
                )}
              </div>
            );
          })}
          <div style={{ marginTop: 20, padding: 16, border: `1px solid ${theme.border.default}`, borderRadius: 12, textAlign: "center" }}>
            <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize }}>Your car cost per hour for {hours} hours worked</div>
            <div style={{ color: theme.text.primary, fontWeight: 600, fontSize: theme.font.heading2.fontSize, marginTop: 4 }}>{money(fin.lo)}–{money(fin.hi)}</div>
            <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize, marginTop: 4 }}>Low uses gas at {mi(effLo)} mi/hr, high uses gas at {mi(effHi)} mi/hr</div>
            {showWk && <div style={{ color: theme.text.primary, fontWeight: 600, marginTop: 8 }}>{money(fin.lo * hours * daysWk)}–{money(fin.hi * hours * daysWk)} per week ({daysWk} days × {hours} hrs)</div>}
          </div>
          </div>) : (
            <div style={{ padding: 16, border: `1px dashed ${theme.border.default}`, borderRadius: 12, textAlign: "center", color: theme.text.secondary }}>Enter all fields to see your cost per hour</div>
          )}
          <div style={{ marginTop: 16 }}>
            <Text>{`Gas uses your car's MPG (${mpg} mpg). Own mode uses your cost per mile; Rent/Lease splits what you paid over the days you have the car. The hours picker sets the row that opens; tap any row to open it too. Only companies with a published miles-per-hour figure are in the picker; Uber Eats, Grubhub, Roadie, Favor, Shipt, Gopuff, Uber and Lyft have none of their own, so pick No company and type your own.`}</Text>
            <LinkCards links={ALL_SOURCES.map((s: Src) => ({ title: s.title, site: s.site, href: s.href }))} />
          </div>
        </div>
      )}
    </div>
  );
}

function Header() {
  const theme = useGrokTheme();
  return (
    <div style={{ textAlign: "center", margin: "4px 0 20px" }}>
      <div style={{ fontSize: theme.font.heading1.fontSize, fontWeight: 700, color: theme.text.primary }}>DGP/hr Calculator</div>
      <div style={{ fontSize: theme.font.heading3.fontSize, color: theme.text.secondary, marginTop: 4 }}>driver gig pay</div>
    </div>
  );
}

export default function App() {
  return (
    <Page title="">
      <Section id="calculator">
        <Header />
        <Tool />
      </Section>
    </Page>
  );
}

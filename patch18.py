s=open('t17.tsx').read()
a=s.index('type RentMpg = {')
b=s.index('\n}\n', s.index('function RentMpgInput'))+3
new='''type RentMpg = { make: string; model: string; year: string; odo: string; entry: "" | "avg" | "range"; avg: string; low: string; high: string; src: "" | "car" | "chosen" };
const RENT0: RentMpg = { make: "", model: "", year: "", odo: "", entry: "", avg: "", low: "", high: "", src: "" };
const carKey = (c: Car) => `${c.model}|||${c.trim}`;
const rentMakes = (): string[] => Array.from(new Set(CARS.map((c: Car) => c.make))).sort();
const rentModels = (make: string): string[] => (make ? Array.from(new Set(CARS.filter((c: Car) => c.make === make).map((c: Car) => carKey(c)))) : []);
const rentYears = (make: string, key: string): string[] => (make && key ? Array.from(new Set(CARS.filter((c: Car) => c.make === make && carKey(c) === key).map((c: Car) => String(c.year)))).sort().reverse() : []);
const rentCar = (make: string, key: string, year: string): Car | null => (make && key && year ? (CARS.find((c: Car) => c.make === make && carKey(c) === key && String(c.year) === year) ?? null) : null);
const posNum = (s: string) => { const n = parseFloat(s); return isFinite(n) && n > 0 ? n : 0; };
// Dropdown options for MPG: "--" plus 15 to 60 in steps of 1, plus any exact value already chosen (e.g. an EPA value outside 15-60) so the selection is never wrong.
const mpgOptions = (extra: string[]): { value: string; label: string }[] => {
  const nums: number[] = [];
  for (let n = 15; n <= 60; n++) nums.push(n);
  extra.forEach((e: string) => { const n = posNum(e); if (n > 0 && !nums.includes(n)) nums.push(n); });
  nums.sort((a: number, b: number) => a - b);
  return nums.map((n: number) => ({ value: String(n), label: String(n) }));
};
// The MPG range the calculator uses. While "MPG entry" is "--" nothing is used. Average: that value for both.
// Range: both set -> low and high (swapped if entered the other way round); one set -> used for both; none -> not valid yet.
const rentRange = (r: RentMpg): { lo: number; hi: number; swapped: boolean; single: boolean } => {
  if (r.entry === "") return { lo: 0, hi: 0, swapped: false, single: false };
  if (r.entry === "avg") { const v = posNum(r.avg); return { lo: v, hi: v, swapped: false, single: false }; }
  const a = posNum(r.low);
  const b = posNum(r.high);
  if (a > 0 && b > 0) return { lo: Math.min(a, b), hi: Math.max(a, b), swapped: a > b, single: false };
  const one = a > 0 ? a : b;
  return { lo: one, hi: one, swapped: false, single: one > 0 };
};

function RentMpgInput(props: { r: RentMpg; setR: (f: (r: RentMpg) => RentMpg) => void }) {
  const theme = useGrokTheme();
  const r = props.r;
  const small = { color: theme.text.secondary, fontSize: theme.font.label.fontSize };
  const rng = rentRange(r);
  const models = rentModels(r.make);
  const years = rentYears(r.make, r.model);
  const picked = rentCar(r.make, r.model, r.year);
  // A full make+model+year pick fills the MPG: entry "--" or Average -> Average with the EPA value; Range -> both Low and High = EPA value.
  // Clearing the car clears MPG values that the car filled (the entry type is left as it is).
  const fill = (c: Car | null) => (x: RentMpg): RentMpg => {
    if (c) {
      const v = String(c.mpg);
      return x.entry === "range" ? { ...x, low: v, high: v, src: "car" } : { ...x, entry: "avg", avg: v, src: "car" };
    }
    return x.src === "car" ? { ...x, avg: "", low: "", high: "", src: "" } : x;
  };
  const pickMake = (v: string) => props.setR((x: RentMpg) => fill(null)({ ...x, make: v, model: "", year: "" }));
  const pickModel = (v: string) => props.setR((x: RentMpg) => {
    const ys = rentYears(x.make, v);
    const year = ys.length === 1 ? ys[0] : "";
    return fill(rentCar(x.make, v, year))({ ...x, model: v, year });
  });
  const pickYear = (v: string) => props.setR((x: RentMpg) => fill(rentCar(x.make, x.model, v))({ ...x, year: v }));
  // Changing an MPG dropdown value is the manual override: it resets Make (which stays visible) and clears the Model/Year/Odometer row. The car auto-fill does not go through here.
  const chooseMpg = (which: "avg" | "low" | "high", v: string) => props.setR((x: RentMpg) => {
    const next: RentMpg = { ...x, [which]: v, make: "", model: "", year: "", odo: "" };
    const any = next.entry === "avg" ? posNum(next.avg) > 0 : posNum(next.low) > 0 || posNum(next.high) > 0;
    return { ...next, src: any ? "chosen" : "" };
  });
  // Changing only the entry type never resets the car. Average -> Range copies the average into both Low and High.
  // Range -> Average uses the midpoint of the range (a single set value is its own midpoint), rounded.
  const changeEntry = (v: string) => props.setR((x: RentMpg) => {
    const entry = v as RentMpg["entry"];
    if (entry === x.entry) return x;
    let next: RentMpg = { ...x, entry };
    if (entry === "range" && x.entry === "avg") next = { ...next, low: x.avg, high: x.avg };
    if (entry === "avg" && x.entry === "range") {
      const rr = rentRange(x);
      next = { ...next, avg: rr.lo > 0 ? String(Math.round((rr.lo + rr.hi) / 2)) : "" };
    }
    return next;
  });
  const rngTxt = rng.lo === rng.hi ? `${rng.lo}` : `${rng.lo} to ${rng.hi}`;
  const srcName = r.src === "car" ? "the car's EPA combined MPG" : "your chosen MPG";
  const opts = mpgOptions([r.avg, r.low, r.high]);
  return (
    <div data-testid="rent-mpg" style={{ marginBottom: 16 }}>
      <div style={{ fontSize: theme.font.heading3.fontSize, color: theme.text.primary, marginBottom: 8 }}>Enter miles per gallon range or select car from menu.</div>
      <div style={{ maxWidth: 320, marginBottom: 8 }}>
        <Select label="MPG entry" placeholder="--" options={[{ value: "avg", label: "Average" }, { value: "range", label: "Range" }]} value={r.entry} onChange={changeEntry} />
      </div>
      {r.entry === "avg" && (
        <div data-testid="mpg-avg" style={{ maxWidth: 320, marginBottom: 8 }}>
          <Select label="Average MPG" placeholder="--" options={opts} value={r.avg} onChange={(v: string) => chooseMpg("avg", v)} />
        </div>
      )}
      {r.entry === "range" && (
        <div data-testid="mpg-range" style={{ display: "flex", gap: 12, marginBottom: 8 }}>
          <div style={{ flex: "1 1 0", minWidth: 0 }}><Select label="Low MPG" placeholder="--" options={opts} value={r.low} onChange={(v: string) => chooseMpg("low", v)} /></div>
          <div style={{ flex: "1 1 0", minWidth: 0 }}><Select label="High MPG" placeholder="--" options={opts} value={r.high} onChange={(v: string) => chooseMpg("high", v)} /></div>
        </div>
      )}
      <div data-testid="car-section">
      <div style={{ maxWidth: 320, marginBottom: 8 }}>
        <Select label="Make" placeholder="--" options={rentMakes().map((m: string) => ({ value: m, label: m }))} value={r.make} onChange={pickMake} />
      </div>
      {r.make !== "" && (
        <div data-testid="rent-row" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
          <div style={{ flex: "1 1 150px", minWidth: 130 }}><Select label="Model" placeholder="--" options={models.map((k: string) => ({ value: k, label: k.replace("|||", " ") }))} value={r.model} onChange={pickModel} /></div>
          <div style={{ flex: "1 1 100px", minWidth: 90 }}><Select label="Year" placeholder="--" disabled={r.model === ""} options={years.map((y: string) => ({ value: y, label: y }))} value={r.year} onChange={pickYear} /></div>
          <div style={{ flex: "1 1 140px", minWidth: 130 }}>
            <Input label="Odometer (optional)" type="number" placeholder="miles" value={r.odo} onChange={(v: string) => props.setR((x: RentMpg) => ({ ...x, odo: v }))} />
            <div style={{ ...small, fontSize: 11, marginTop: 2 }}>not used in rental math</div>
          </div>
        </div>
      )}
      {picked && <div style={{ marginBottom: 12 }}><Text>{`EPA combined MPG for ${picked.year} ${picked.make} ${picked.model} ${picked.trim}: ${epaUrl(picked.epaId)}`}</Text></div>}
      </div>
      <div data-testid="active-source" style={{ ...small, marginBottom: 4 }}>
        {rng.lo > 0
          ? `Active source: ${srcName}, ${rngTxt} mpg.${rng.single ? " (Only one MPG is set, so it is used for both.)" : ""}${rng.swapped ? " (Low was higher than High, so they were swapped.)" : ""}`
          : "Choose an MPG or pick a car. Nothing is assumed until you do."}
      </div>
    </div>
  );
}
'''
s=s[:a]+new+s[b:]
open('t18.tsx','w').write(s)

// Variant picker (after year): options that differ in gas mileage, e.g. hybrid vs gas, engine, drivetrain, trim group. Source: EPA fueleconomy.gov.
// Maintenance does not vary by variant: m comes only from the odometer bracket, so no per-variant maintenance data exists.
type CarVariant = { tag: string; label: string; city: number; hwy: number; comb: number; kwh: number };
function carVariants(make: string, model: string, year: number): CarVariant[] {
  const idx = VARIANT_INDEX[make + "|" + model];
  if (!idx) return [];
  let listId = -1;
  for (const part of idx.split(";")) {
    const [l, ys] = part.split(":");
    if (ys.split(",").includes(String(year))) { listId = parseInt(l, 10); break; }
  }
  if (listId < 0) return [];
  type Raw = { pw: string; trim: string; eng: string; drv: string; extra: string; trans: string; city: number; hwy: number; comb: number; kwh: number };
  const raw: Raw[] = VARIANT_LISTS[listId].split(",").map((id: string) => {
    const f = VARIANT_DEFS[parseInt(id, 10)].split(",");
    const wd = (i: number) => VARIANT_WORDS[parseInt(f[i], 10)];
    return { pw: wd(0), trim: wd(1), eng: wd(2), drv: wd(3), extra: wd(4), trans: wd(5), city: parseInt(f[6], 10), hwy: parseInt(f[7], 10), comb: parseInt(f[8], 10), kwh: f[9] ? parseFloat(f[9]) : 0 };
  });
  const join = (d: Raw, keys: (keyof Raw)[], sep: string) => keys.map((k: keyof Raw) => String(d[k])).filter((x: string) => x !== "").join(sep);
  const baseKeys: (keyof Raw)[] = ["pw", "trim", "eng", "drv", "extra"];
  const count: Record<string, number> = {};
  for (const d of raw) { const k = join(d, baseKeys, "|"); count[k] = (count[k] ?? 0) + 1; }
  const multiDrive = new Set(raw.map((d: Raw) => d.drv)).size > 1;
  const drv: (keyof Raw)[] = multiDrive ? ["drv"] : [];
  const levels: (keyof Raw)[][] = [["pw", "trim", ...drv], ["pw", "trim", "eng", ...drv], ["pw", "trim", "eng", "drv"], ["pw", "trim", "eng", "drv", "extra"], ["pw", "trim", "eng", "drv", "extra", "trans"]];
  let lv = levels[levels.length - 1];
  for (const L of levels) {
    if (new Set(raw.map((d: Raw) => join(d, L, " "))).size === raw.length && raw.every((d: Raw) => join(d, L, " ") !== "")) { lv = L; break; }
  }
  return raw.map((d: Raw) => ({
    tag: join(d, lv, " ") || join(d, ["eng", "drv"], " "),
    label: join(d, count[join(d, baseKeys, "|")] > 1 || lv.includes("trans") ? [...baseKeys, "trans"] : baseKeys, " · "),
    city: d.city, hwy: d.hwy, comb: d.comb, kwh: d.kwh,
  }));
}
// The picked variant tags the model name: "Camry (hybrid)" + "Hybrid AWD" -> "Camry Hybrid AWD".
function carDisplayName(model: string, v: CarVariant | null): string {
  if (!v) return model;
  return model.replace(/ \((gas|hybrid|electric)\)$/, "") + " " + v.tag;
}

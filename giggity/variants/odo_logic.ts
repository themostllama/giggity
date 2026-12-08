// Odometer photo check (own or finance). The reading is read-only: it only fills from the photo, and a bad reading means a retake. No typed correction.
// Rules that run for real here: blur (Laplacian variance of the photo), digits/number format, lower than the last saved odometer, and outliers against the car's age.
// ODO_MAX_MILES_PER_YEAR is a prototype heuristic for gig-driver wear, not a published figure.
const ODO_MAX_DIGITS = 6;
const ODO_BLUR_MIN = 40; // Laplacian variance of a 160px grayscale copy; sharp samples score far above, blurred ones far below
const ODO_MAX_MILES_PER_YEAR = 40000;
type OdoCheckInput = { raw: string; blur: number | null; lastSaved: number | null; carYear: number; thisYear: number; dashboardOk: boolean; make: string; model: string };
type OdoCheck = { ok: boolean; value: number; reasons: string[] };
function laplacianVariance(gray: ArrayLike<number>, w: number, h: number): number {
  let n = 0, sum = 0, sumSq = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const l = gray[i - 1] + gray[i + 1] + gray[i - w] + gray[i + w] - 4 * gray[i];
      sum += l; sumSq += l * l; n++;
    }
  }
  if (n === 0) return 0;
  const mean = sum / n;
  return sumSq / n - mean * mean;
}
function checkOdometerReading(i: OdoCheckInput): OdoCheck {
  const reasons: string[] = [];
  if (i.blur !== null && i.blur < ODO_BLUR_MIN) reasons.push("The photo is too blurry to read. Retake it with the odometer in focus.");
  const raw = i.raw.replace(/[,\s]/g, "");
  let value = 0;
  if (raw === "") reasons.push("No number was found in the photo.");
  else if (!/^\d+$/.test(raw)) reasons.push(`The reading isn't a number: “${i.raw.trim()}”.`);
  else if (raw.replace(/^0+(?=\d)/, "").length > ODO_MAX_DIGITS) reasons.push(`The reading has ${raw.length} digits; an odometer shows at most ${ODO_MAX_DIGITS}.`);
  else {
    value = parseInt(raw, 10);
    if (value <= 0) reasons.push("The reading is 0 miles.");
    if (i.lastSaved !== null && value < i.lastSaved) reasons.push(`${value.toLocaleString()} mi is lower than your last saved odometer, ${i.lastSaved.toLocaleString()} mi.`);
    const maxMiles = ODO_MAX_MILES_PER_YEAR * (Math.max(i.thisYear - i.carYear, 0) + 1);
    if (value > maxMiles) reasons.push(`${value.toLocaleString()} mi is too high for a ${i.carYear} (more than ${maxMiles.toLocaleString()} mi).`);
  }
  if (!i.dashboardOk) reasons.push(`The dashboard in the photo doesn't look like a ${i.make} ${i.model}.`);
  return { ok: reasons.length === 0, value: reasons.length === 0 ? value : 0, reasons };
}

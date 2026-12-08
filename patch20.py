s=open('t19.tsx').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:80],s.count(a))
    s=s.replace(a,b)
rep('''// Age position p: Edmunds assumes 15,000 miles a year, so year y is centred on odometer (y - 0.5) x 15,000.
const ODO_MI_PER_YEAR = 15000;''','''// Age: the car's age in years = current calendar year (device clock) - the selected car's model year; 0 or less counts as year 1.
// The odometer is not used for age.
const carAge = (modelYear: number, nowYear: number) => { const a = nowYear - modelYear; return a <= 0 ? 1 : a; };''')
rep('const estimate = (c: Car, odo: number): Est => {\n  const avg = carCpm(c);\n  const pos = odo / ODO_MI_PER_YEAR + 0.5;',
    'const estimate = (c: Car, age: number): Est => {\n  const avg = carCpm(c);\n  const pos = age;')
rep('''  const needOdo = car === "own" && !!listed;
  const odoVal = parseFloat(odoText);
  const odoOk = odoText.trim() !== "" && isFinite(odoVal) && odoVal >= 0 && odoVal <= 999999;
  const est: Est | null = listed && odoOk ? estimate(listed, odoVal) : null;
  const carReady = mpg > 0 && (!needOdo || odoOk);''','''  const nowYear = new Date().getFullYear();
  const age = listed ? carAge(listed.year, nowYear) : 0;
  const est: Est | null = listed ? estimate(listed, age) : null;
  const carReady = mpg > 0;''')
rep('<Input label="Current odometer mileage (required)" type="number" placeholder="e.g. 37218" value={odoText} onChange={(v: string) => setOdoText(v)} /></div>',
    '<Input label="Current odometer mileage (optional)" type="number" placeholder="e.g. 37218" value={odoText} onChange={(v: string) => setOdoText(v)} /><div style={{ ...small, fontSize: 11, marginTop: 2 }}>not used in the maintenance math</div></div>')
rep('{ label: `Adjusted for ${Math.round(odoVal).toLocaleString()} mi`, value:', '{ label: `Adjusted for age ${age} ${age === 1 ? "year" : "years"}`, value:')
rep('maintenance-and-repair cost at the age that matches ${Math.round(odoVal).toLocaleString()} mi (15,000 mi a year) is',
    'maintenance-and-repair cost at age ${age} ${age === 1 ? "year" : "years"} (${nowYear} minus the ${listed.year} model year) is')
rep('times its year 1 to 5 level at your mileage, applied','times its year 1 to 5 level at age ${age} ${age === 1 ? "year" : "years"} (${nowYear} minus the ${listed.year} model year), applied')
rep('{`Your mileage is past the end of the published curve (${est.kind === "model" ? "10 years, about 142,500 mi" : "15 years, about 217,500 mi"})','{`Your car\'s age is past the end of the published curve (${est.kind === "model" ? "10 years" : "15 years"})')
rep('{ value: "adj", label: "Adjusted for my odometer" }','{ value: "adj", label: "Adjusted for car age" }')
open('t20.tsx','w').write(s)

s=open('t18.tsx').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a,s.count(a))
    s=s.replace(a,b)
rep('odo: string; entry: "" | "avg" | "range"; avg: string;','odo: string; gas: string; entry: "" | "avg" | "range"; avg: string;')
rep('odo: "", entry: "", avg: "", low: "", high: "", src: "" };','odo: "", gas: "", entry: "", avg: "", low: "", high: "", src: "" };')
# gas price field at top of rent block, above the instruction line
rep('''      <div style={{ fontSize: theme.font.heading3.fontSize, color: theme.text.primary, marginBottom: 8 }}>Enter miles per gallon range or select car from menu.</div>''','''      <div data-testid="rent-gas" style={{ display: "flex", alignItems: "flex-end", gap: 8, marginBottom: 14, maxWidth: 320 }}>
        <div style={{ flex: "0 1 160px" }}><Input label="Gas price" type="number" placeholder="--" value={r.gas} onChange={(v: string) => props.setR((x: RentMpg) => ({ ...x, gas: v }))} /></div>
        <div style={{ ...small, paddingBottom: 6 }}>per gallon</div>
      </div>
      <div style={{ fontSize: theme.font.heading3.fontSize, color: theme.text.primary, marginBottom: 8 }}>Enter miles per gallon range or select car from menu.</div>''')
# tool-level gas value for rent
rep('''  const gasPerMileWorst = carReady && mpg > 0 ? gas / mpg : 0;
  const gasPerMileBest = carReady && mpgBest > 0 ? gas / mpgBest : 0;''','''  const rentGasOk = car === "rent" && posNum(rent.gas) > 0;
  const gasUsed = car === "rent" ? posNum(rent.gas) : gas;
  const gasDone = car === "rent" ? rentGasOk : !!done.gas;
  const gasPerMileWorst = carReady && mpg > 0 ? gasUsed / mpg : 0;
  const gasPerMileBest = carReady && mpgBest > 0 ? gasUsed / mpgBest : 0;''')
rep('''&& !!done.gas && !!done.hours &&''','''&& gasDone && !!done.hours &&''')
rep('''      {car === "rent" && mpg <= 0 && (
        <div data-testid="rent-prompt" style={{ padding: 16, border: `1px dashed ${theme.border.default}`, borderRadius: 12, textAlign: "center", color: theme.text.secondary, marginBottom: 16 }}>Enter MPG or pick a car to see your results.</div>
      )}''','''      {car === "rent" && (mpg <= 0 || !rentGasOk) && (
        <div data-testid="rent-prompt" style={{ padding: 16, border: `1px dashed ${theme.border.default}`, borderRadius: 12, textAlign: "center", color: theme.text.secondary, marginBottom: 16 }}>Enter gas price and MPG or pick a car to see your results.</div>
      )}''')
# slider only in own; rent gas-per-mile line uses typed gas
rep('''          <div style={wrap}>
            <Slider label="Gas price" value={gas} min={2} max={5} step={0.05} show={(v: number) => (done.gas ? "$" + v.toFixed(2) + "/gal" : "not set")} onChange={(v: number) => { setGas(v); mark("gas"); }} />
          </div>
          {car === "rent" && (
            <div data-testid="gas-per-mile" style={{ ...small, marginTop: -6, marginBottom: 14 }}>
              {done.gas ? `Gas per mile: best ${money(gas / mpgBest)} (at ${mpgBest} mpg, the high end) to worst ${money(gas / mpg)} (at ${mpg} mpg, the low end)` : "Move the gas price slider to see gas per mile"}''','''          {car === "own" && (
          <div style={wrap}>
            <Slider label="Gas price" value={gas} min={2} max={5} step={0.05} show={(v: number) => (done.gas ? "$" + v.toFixed(2) + "/gal" : "not set")} onChange={(v: number) => { setGas(v); mark("gas"); }} />
          </div>
          )}
          {car === "rent" && (
            <div data-testid="gas-per-mile" style={{ ...small, marginTop: -6, marginBottom: 14 }}>
              {gasDone ? `Gas per mile: best ${money(gasUsed / mpgBest)} (at ${mpgBest} mpg, the high end) to worst ${money(gasUsed / mpg)} (at ${mpg} mpg, the low end)` : "Enter a gas price above to see gas per mile"}''')
open('t19.tsx','w').write(s)

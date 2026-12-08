function Tool() {
  const theme = useGrokTheme();
  const [cpmText, setCpmText] = useState<string>("");
  const [cpmUse, setCpmUse] = useState<string>("adj");
  const [rent, setRent] = useState<RentMpg>(RENT0);
  const [car, setCar] = useState<"" | "own" | "rent">("");
  const [gigId, setGigId] = useState<string>("");
  const gig = (GIGS.find((g: Gig) => g.id === gigId) ?? GIGS[0]) as Gig;
  const hasGig = gigId !== "";
  const pickGig = (v: string) => { setGigId(v); const g = GIGS.find((x: Gig) => x.id === v) as Gig; setMLo(g.mphLow); setMHi(g.mphHigh); };
  const mode = car === "own" ? "permile" : "rental";
  const [total, setTotal] = useState<number>(239);
  const [days, setDays] = useState<number>(7);
  const [cpm, setCpm] = useState<number>(0.3);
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

  // Both modes share the same gas price, MPG entry and car picker (make, model, year, odometer).
  const rentR = rentRange(rent);
  const listed = car === "own" ? rentCar(rent.make, rent.model, rent.year) : null; // Own: the picked car drives the car cost per mile
  const ownEntry = car === "own" && !listed; // Own with no car picked: type your own cost per mile
  const mpg = rentR.lo; // worst case (lowest MPG)
  const mpgBest = rentR.hi; // best case (highest MPG)
  const mpgTxt = mpgBest === mpg ? `${mpg}` : `${mpg} to ${mpgBest}`;
  const nowYear = new Date().getFullYear();
  const age = listed ? carAge(listed.year, nowYear) : 0;
  const est: Est | null = listed ? estimate(listed, age) : null;
  const carReady = mpg > 0;
  const ownCpmOk = cpmText.trim() !== "" && isFinite(parseFloat(cpmText)) && parseFloat(cpmText) >= 0;
  const effCpm = ownEntry ? typed(cpmText, 0) : est && cpmUse === "adj" ? est.adj : est && cpmUse === "pub" ? est.avg : cpm;
  const cpmReady = ownEntry ? ownCpmOk : cpmUse === "custom" ? !!done.cpm : true;

  const daily = total / days;
  const effLo = isCustom ? typed(loText, mLo) : mLo;
  const effHi = isCustom ? Math.max(typed(hiText, typed(loText, mHi)), effLo) : mHi;
  const gasUsed = posNum(rent.gas);
  const gasDone = gasUsed > 0;
  const gasPerMileWorst = carReady && mpg > 0 ? gasUsed / mpg : 0;
  const gasPerMileBest = carReady && mpgBest > 0 ? gasUsed / mpgBest : 0;
  const calc = (h: number) => {
    const gLo = effLo * gasPerMileBest;
    const gHi = effHi * gasPerMileWorst;
    const carLo = mode === "rental" ? daily / h : effLo * effCpm;
    const carHi = mode === "rental" ? daily / h : effHi * effCpm;
    return { gLo, gHi, carLo, carHi, lo: carLo + gLo, hi: carHi + gHi };
  };
  const showPay = pay > 0;
  const mphReady = isCustom ? loText.trim() !== "" : hasGig;
  const showWk = mode === "rental";
  const payReady = pay > 0 && (payType !== "orders" || num(oNum) > 0);
  const ready = carReady && payReady && mphReady && (!showWk || dpw !== "") && gasDone && !!done.hours && (mode === "rental" ? !!done.total && !!done.days : cpmReady);
  const fin = calc(hours);
  const rows = HOURS.includes(hours) ? HOURS : [...HOURS, hours].sort((a: number, b: number) => a - b);
  // Rental share per mile at the chosen hours = (daily rental / hours) / miles per hour; the most miles gives the lowest share.
  const rentShareOk = mode === "rental" && !!done.total && !!done.days && !!done.hours && mphReady && effLo > 0;
  const carMileLo = mode === "rental" ? (rentShareOk ? daily / hours / effHi : 0) : effCpm;
  const carMileHi = mode === "rental" ? (rentShareOk ? daily / hours / effLo : 0) : effCpm;
  const carMileOk = mode === "rental" ? rentShareOk : cpmReady;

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
      <div data-testid="sec-mode" style={{ marginBottom: 16 }}>
        <Select
          label="Your car situation"
          placeholder="Select one"
          options={[{ value: "own", label: "Own (including financed)" }, { value: "rent", label: "Rent/Lease" }]}
          value={car}
          onChange={(v: string) => setCar(v as "own" | "rent")}
        />
      </div>

      {car !== "" && <RentMpgInput r={rent} setR={setRent} own={car === "own"} />}

      {car !== "" && (
        <div>
          <div data-testid="sec-carcost">
          {mode === "rental" ? (
            <div>
              <div style={wrap}>
                <Slider label="Rental total paid" value={total} min={0} max={1000} step={1} show={(v: number) => (done.total ? "$" + v : "not set")} onChange={(v: number) => { setTotal(v); mark("total"); }} />
                <Slider label="Rental days" value={days} min={1} max={30} step={1} show={(v: number) => (done.days ? v + (v === 1 ? " day" : " days") : "not set")} onChange={(v: number) => { setDays(v); mark("days"); }} />
              </div>
              <div style={{ ...small, marginTop: -6, marginBottom: 14 }}>{done.total && done.days ? `Daily rental: ${money(daily)}` : "Move both sliders to set your rental"}</div>
              <div style={{ marginBottom: 14 }}>
                <Select label="Days per week" options={[1, 2, 3, 4, 5, 6, 7].map((n: number) => ({ value: String(n), label: String(n) }))} value={dpw} onChange={(v: string) => setDpw(v)} />
              </div>
            </div>
          ) : ownEntry ? (
            <div style={{ marginBottom: 14 }}>
              <div style={wrap}>
                <div style={{ flex: "1 1 200px" }}><Input label="Cost per mile, not gas ($, needed for Own)" type="number" placeholder="e.g. 0.32" value={cpmText} onChange={(v: string) => setCpmText(v)} /></div>
              </div>
              <div data-testid="own-cpm" style={{ ...small, marginTop: -6 }}>{ownCpmOk ? `Car cost per mile (not gas): ${cents(effCpm)}, from the box above` : "No car picked: type your car cost per mile (not gas), or pick a make, model and year above"}</div>
            </div>
          ) : (
            <div>
              {est && listed && (
                <div style={{ marginBottom: 14, padding: 14, border: `1px solid ${theme.border.default}`, borderRadius: 12 }}>
                  <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 8 }}>Car cost per mile (not gas), from the car you picked</div>
                  <div data-testid="own-cpm" style={{ fontWeight: 600, fontSize: theme.font.heading3.fontSize, color: theme.text.primary, marginBottom: 8 }}>{`${cents(effCpm)}/mi`}</div>
                  <Properties
                    items={[
                      { label: "Published average (Edmunds, new to 75,000 mi)", value: `${cents(est.avg)}/mi` },
                      { label: `Adjusted for age ${age} years`, value: `${cents(est.adj)}/mi (${est.delta >= 0 ? "+" : "-"}${cents(Math.abs(est.delta))})` },
                    ]}
                  />
                  <div style={{ marginTop: 8 }}>
                    <Text>
                      {est.kind === "model"
                        ? `Only maintenance and repairs are adjusted. CarEdge's published ${listed.make} ${listed.model.split(" (")[0]} maintenance-and-repair cost at age ${age} years (${nowYear} minus the ${listed.year} model year) is ${est.mult.toFixed(2)} times its year 1 to 5 average, applied to AAA's ${cents(MR_SHARE)} per mile maintenance, repair and tires figure. Depreciation, insurance, financing and taxes are not adjusted (no cited per-mile source).`
                        : `Generic adjustment: no per-model maintenance curve was found for this model. Only maintenance and repairs are adjusted, using the Argonne 2021 fleet curve (about $0.06 to 0.08 per mile in year 1 rising roughly linearly to $0.29 to 0.34 in year 15; midpoints used). That curve is ${est.mult.toFixed(2)} times its year 1 to 5 level at age ${age} years (${nowYear} minus the ${listed.year} model year), applied to AAA's ${cents(MR_SHARE)} per mile maintenance, repair and tires figure. Depreciation, insurance, financing and taxes are not adjusted.`}
                    </Text>
                    {est.capped && <Text>{`Your car's age is past the end of the published curve (${est.kind === "model" ? "10 years" : "15 years"}), so the last published year is used and nothing is extrapolated.`}</Text>}
                    {listed.year < 2025 && <Text>{`Edmunds prices the ${listed.year} ${listed.model.split(" (")[0]} as a used car, so its published average is not strictly a new-car years 1 to 5 figure.`}</Text>}
                  </div>
                </div>
              )}
              <div style={{ marginBottom: 12 }}>
                <Select
                  label="Cost per mile to use for You keep per hour"
                  options={[{ value: "adj", label: "Adjusted for car age" }, { value: "pub", label: "Published average" }, { value: "custom", label: "My own (slider)" }]}
                  value={cpmUse}
                  onChange={(v: string) => setCpmUse(v)}
                />
              </div>
              {cpmUse === "custom" && (
                <div style={wrap}>
                  <Slider label="Car cost per mile (not gas)" value={cpm} min={0} max={1} step={0.01} show={(v: number) => (done.cpm ? cents(v) : "not set")} onChange={(v: number) => { setCpm(v); mark("cpm"); }} />
                </div>
              )}
            </div>
          )}
          </div>

          <div data-testid="sec-work" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 14, color: theme.text.primary, fontSize: theme.font.heading3.fontSize }}>
            <span>If I work</span>
            <HourSpinner value={done.hours ? hours : null} onChange={(v: number) => { setHours(v); mark("hours"); }} />
            <span>hours with</span>
            <div style={{ flex: "1 1 200px", minWidth: 180 }}>
              <Select label="Gig company" placeholder="Select one" options={GIGS.map((g: Gig) => ({ value: g.id, label: g.name }))} value={gigId} onChange={pickGig} />
            </div>
          </div>

          {hasGig && !isCustom && (
            <div style={{ marginBottom: 14 }}>
              <Text>{gig.note}</Text>
              {gig.sources.map((s: Src) => (
                <Text key={s.href}>{`Source: ${s.site}, ${s.title} ${s.href}`}</Text>
              ))}
            </div>
          )}

          {hasGig && gig.dailyMiles !== null && (
            <div style={{ textAlign: "center", margin: "6px 0 14px" }}>
              <div style={{ fontWeight: 600, fontSize: theme.font.heading3.fontSize, color: theme.text.primary }}>{gig.dailyMiles} average</div>
              <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize }}>miles per day, Thomas's own figure (no published source)</div>
            </div>
          )}

          {isCustom ? (
            <div data-testid="sec-mph" style={wrap}>
              <div style={{ flex: "1 1 140px" }}>
                <Input label="My miles per hour, low" type="number" placeholder="e.g. 22" value={loText} onChange={(v: string) => setLoText(v)} />
              </div>
              <div style={{ flex: "1 1 140px" }}>
                <Input label="My miles per hour, high (optional)" type="number" placeholder="same as low if blank" value={hiText} onChange={(v: string) => setHiText(v)} />
              </div>
            </div>
          ) : hasGig ? (
            <div data-testid="sec-mph" style={wrap}>
              <Slider label={`Miles per hour, low (${gig.name} published ${mi(gig.mphLow)})`} value={mLo} min={0} max={60} step={0.1} show={(v: number) => mi(v) + " mi/hr"} onChange={(v: number) => { setMLo(v); if (v > mHi) setMHi(v); }} />
              <Slider label={`Miles per hour, high (${gig.name} published ${mi(gig.mphHigh)})`} value={mHi} min={0} max={60} step={0.1} show={(v: number) => mi(v) + " mi/hr"} onChange={(v: number) => { setMHi(v); if (v < mLo) setMLo(v); }} />
            </div>
          ) : null}

          <div data-testid="sec-pay" style={{ marginBottom: 12 }}>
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

          <div data-testid="sec-out">
          {(!carReady || !gasDone) && (
            <div data-testid="rent-prompt" style={{ padding: 16, border: `1px dashed ${theme.border.default}`, borderRadius: 12, textAlign: "center", color: theme.text.secondary, marginBottom: 16 }}>Enter gas price and MPG or pick a car to see your results.</div>
          )}
          {carReady && (
            <div data-testid="cost-per-mile" style={{ marginBottom: 14, padding: 12, border: `1px solid ${theme.border.default}`, borderRadius: 12 }}>
              <div data-testid="total-cpm" style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 4 }}>
                {gasDone && carMileOk
                  ? `Total cost per mile: ${money(gasPerMileBest + carMileLo)} to ${money(gasPerMileWorst + carMileHi)} (gas + ${mode === "rental" ? `rental share at ${hours} hrs` : "car cost"})`
                  : mode === "rental" ? "Total cost per mile: set the gas price, rental, hours and company to see it" : "Total cost per mile: set the gas price and car cost per mile to see it"}
              </div>
              <div data-testid="gas-per-mile" style={small}>
                {gasDone ? `Gas per mile: best ${money(gasUsed / mpgBest)} (at ${mpgBest} mpg, the high end) to worst ${money(gasUsed / mpg)} (at ${mpg} mpg, the low end)` : "Enter a gas price above to see gas per mile"}
              </div>
              {carMileOk && (
                <div data-testid="car-per-mile" style={small}>
                  {mode === "rental" ? `Rental share per mile: ${money(carMileLo)} to ${money(carMileHi)} (${money(daily)} a day ÷ ${hours} hrs ÷ ${mi(effHi)} to ${mi(effLo)} mi/hr)` : `Car cost per mile (not gas): ${cents(effCpm)}`}
                </div>
              )}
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
                        { label: "Gas low per hour", value: `${money(c.gLo)} (${mi(effLo)} mi/hr at ${mpgBest} mpg)` },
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
          <div data-testid="summary" style={{ marginTop: 20, padding: 16, border: `1px solid ${theme.border.default}`, borderRadius: 12, textAlign: "center" }}>
            <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize }}>Your car cost per hour for {hours} hours worked</div>
            <div style={{ color: theme.text.primary, fontWeight: 600, fontSize: theme.font.heading2.fontSize, marginTop: 4 }}>{money(fin.lo)}–{money(fin.hi)}</div>
            <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize, marginTop: 4 }}>Low uses gas at {mi(effLo)} mi/hr, high uses gas at {mi(effHi)} mi/hr</div>
            {showWk && <div style={{ color: theme.text.primary, fontWeight: 600, marginTop: 8 }}>{money(fin.lo * hours * daysWk)}–{money(fin.hi * hours * daysWk)} per week ({daysWk} days × {hours} hrs)</div>}
            {showPay && <div data-testid="keep" style={{ color: theme.text.primary, fontWeight: 700, fontSize: theme.font.heading2.fontSize, marginTop: 12 }}>You keep per hour: {money(pay - fin.hi)}–{money(pay - fin.lo)}</div>}
          </div>
          </div>) : carReady && gasDone ? (
            <div style={{ padding: 16, border: `1px dashed ${theme.border.default}`, borderRadius: 12, textAlign: "center", color: theme.text.secondary }}>Enter all fields to see your cost per hour</div>
          ) : null}
          </div>
          <div data-testid="sec-footer" style={{ marginTop: 16 }}>
            <Text>{`Gas uses your gas price and MPG (${mpgTxt} mpg; the highest MPG gives the low gas cost and the lowest MPG the high gas cost). Own mode uses your cost per mile; Rent/Lease splits what you paid over the days you have the car. The hours picker sets the row that opens; tap any row to open it too. Only companies with a published miles-per-hour figure are in the picker; Uber Eats, Grubhub, Roadie, Favor, Shipt, Gopuff, Uber and Lyft have none of their own, so pick No company and type your own.`}</Text>
            <LinkCards links={ALL_SOURCES.map((s: Src) => ({ title: s.title, site: s.site, href: s.href }))} />
            <LinkCards links={CARS.filter((c: Car, i: number) => !!c.ce && CARS.findIndex((x: Car) => x.ceUrl === c.ceUrl) === i).map((c: Car) => ({ title: `${c.make} ${c.model.split(" (")[0]} maintenance cost by year`, site: "CarEdge", href: c.ceUrl }))} />
            <LinkCards links={CARS.map((c: Car) => ({ title: `${c.name} True Cost to Own`, site: "Edmunds", href: c.edmunds }))} />
            <LinkCards links={CARS.map((c: Car) => ({ title: `${c.name} EPA combined MPG`, site: "fueleconomy.gov", href: epaUrl(c.epaId) }))} />
          </div>
        </div>
      )}
    </div>
  );
}


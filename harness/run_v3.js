const puppeteer = require("puppeteer-core");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 2 });
  const errs = []; p.on("pageerror", e => errs.push(String(e))); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  await p.goto("file://" + __dirname + "/index_v3.html");
  const shot = n => p.screenshot({ path: "/workspace/dgp-car/shots/" + n, fullPage: true });
  const sel = async (label, v) => { await p.select(`select[aria-label="${label}"]`, v); };
  const type = async (label, v) => { await p.click(`input[aria-label="${label}"]`, { clickCount: 3 }); await p.type(`input[aria-label="${label}"]`, v); };
  const click = async t => { const h = await p.evaluateHandle(t => [...document.querySelectorAll("button,[role=button]")].find(e => e.innerText.trim().split("\n")[0] === t), t); if (!h.asElement()) throw new Error("no " + t); await h.asElement().click(); };
  const txt = async () => (await p.evaluate(() => document.body.innerText)).replace(/\n+/g, " | ");
  p.on("pageerror", e => console.log("PAGEERR", String(e)));
  for (const kind of ["own", "financed", "rent", "lease"]) {
    await p.reload();
    if (kind === "own") await shot("v3-step1-ownership.png");
    await click(kind[0].toUpperCase() + kind.slice(1));
    if (kind === "financed") { await type("Monthly payment ($)", "400"); await type("Miles per month", "3000"); }
    await click("Continue");
    if (kind === "rent" || kind === "lease") {
      if (kind === "rent") await shot("v3-rent-hours.png");
      console.log(kind, "HOURS SCREEN:", await txt());
      await type("Hours per week", "40");
      await click("Continue");
    }
    await sel("Make", "Nissan"); await sel("Model", "Sentra"); await sel("Year", "2025"); await type("Odometer (miles)", "37218");
    await click("Continue");
    if (kind === "rent" || kind === "lease") { await type("Rental total paid ($)", "239"); await type("Rental days", "7"); }
    await type("Gas price per gallon ($)", "3.00");
    if (kind === "rent") await shot("v3-rent.png");
    if (kind === "own") await shot("v3-own.png");
    console.log(kind, "COST SCREEN:", await txt());
    console.log("-----");
  }
  console.log("errors", errs);
  await b.close();
})();

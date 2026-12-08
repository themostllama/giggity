const puppeteer = require("puppeteer-core");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 2 });
  const errs = []; p.on("pageerror", e => errs.push(String(e))); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  await p.goto("file://" + __dirname + "/index_v2.html");
  const shot = n => p.screenshot({ path: "/workspace/dgp-car/shots/" + n, fullPage: true });
  const sel = async (label, v) => { await p.select(`select[aria-label="${label}"]`, v); };
  const type = async (label, v) => { await p.click(`input[aria-label="${label}"]`, { clickCount: 3 }); await p.type(`input[aria-label="${label}"]`, v); };
  const click = async t => { const h = await p.evaluateHandle(t => [...document.querySelectorAll("button,[role=button]")].find(e => e.innerText.trim().startsWith(t)), t); await h.asElement().click(); };
  const run = async (kind) => {
    await p.reload();
    await sel("Make", "Nissan"); await sel("Model", "Sentra"); await sel("Year", "2025"); await type("Odometer (miles)", "37218");
    if (kind === "own") await shot("v2-step1-car.png");
    await click("Continue");
    if (kind === "financed") { await click("Financed"); await type("Monthly payment ($)", "400"); await type("Miles per month", "3000"); await shot("v2-step2-own-financed.png"); }
    else await click("Own");
    await click("Continue");
    await type("Gas price per gallon ($)", "3.00");
    await shot(kind === "own" ? "v2-own.png" : "v2-financed.png");
    console.log(kind, (await p.evaluate(() => document.body.innerText)).replace(/\n+/g, " | "));
  };
  await run("own"); await run("financed");
  console.log("errors", errs);
  await b.close();
})();

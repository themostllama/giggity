const puppeteer = require("puppeteer-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.setViewport({ width: 420, height: 900, deviceScaleFactor: 2 });
  await p.goto("file://" + __dirname + "/index2.html"); await sleep(300);
  await p.select('select[aria-label="Your car situation"]', "own");
  const ov = await p.$$eval('select[aria-label="Your car"] option', (os) => (os.find((x) => /Sentra/.test(x.textContent)) || {}).value);
  await p.select('select[aria-label="Your car"]', ov); await sleep(200);
  console.log("odo empty value:", JSON.stringify(await p.$eval('input[aria-label="Current odometer mileage (optional)"]', (e) => e.value)));
  console.log("est rows:", JSON.stringify(await p.$$eval('[data-testid="props"] tr', (rows) => rows.map((r) => [...r.querySelectorAll("td")].map((t) => t.innerText).join(": ")).filter((t) => /Published|Adjusted/.test(t)))));
  console.log("own gas slider in lower section:", !!(await p.$('input[type=range][aria-label="Gas price"]')));
  const sel = await p.$$eval('select', (s) => s.map((x) => x.getAttribute("aria-label") + "=" + x.value));
  console.log(sel);
  await p.screenshot({ path: "/workspace/dgp-car/shots/own-sentra-odo-empty.png", fullPage: true });
  await b.close();
})();

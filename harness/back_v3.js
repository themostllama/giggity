const puppeteer = require("puppeteer-core");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 2 });
  await p.goto("file://" + __dirname + "/index_v3.html");
  const click = async t => { const h = await p.evaluateHandle(t => [...document.querySelectorAll("button,[role=button]")].find(e => e.innerText.trim().split("\n")[0] === t), t); await h.asElement().click(); };
  const h1 = async () => p.evaluate(() => [...document.querySelectorAll("h2")].map(e => e.innerText).join(" / ") + " || " + document.querySelector("p").innerText);
  console.log("start:", await h1());
  await p.screenshot({ path: "/workspace/dgp-car/shots/v3-step1-ownership.png", fullPage: true });
  await click("Lease"); await click("Continue"); console.log("lease after continue:", await h1());
  await click("Back"); console.log("back:", await h1());
  await click("Own"); await click("Continue"); console.log("own after continue:", await h1());
  await click("Back"); console.log("back:", await h1());
  await b.close();
})();

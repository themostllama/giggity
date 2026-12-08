const puppeteer = require("puppeteer-core");
(async () => {
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 600, height: 400, hasTouch: true });
  const errs = []; page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await page.goto("file://" + __dirname + "/index.html");
  const st = () => page.evaluate(() => window.__state);
  const handles = async () => page.evaluate(() => [...document.querySelectorAll('[role="slider"]')].map((h) => { const r = h.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, now: h.getAttribute("aria-valuenow"), min: h.getAttribute("aria-valuemin"), max: h.getAttribute("aria-valuemax") }; }));
  const track = await page.evaluate(() => { const r = document.querySelector('[data-testid="mpg-track"]').getBoundingClientRect(); return { x: r.x, w: r.width, y: r.y + r.height / 2 }; });
  const xFor = (v) => track.x + ((v - 15) / 45) * track.w;
  const labels = () => page.evaluate(() => document.querySelector('[data-testid="mpg-labels"]').innerText);
  const out = [];
  out.push(["initial (unset)", JSON.stringify(await st()), "labels:", JSON.stringify(await labels()), "opacity:", await page.evaluate(() => getComputedStyle(document.querySelector('[role="slider"]')).opacity)]);
  // mouse drag high handle: first touch initializes
  let h = await handles();
  await page.mouse.move(h[1].x, h[1].y); await page.mouse.down(); await page.mouse.move(xFor(40), track.y, { steps: 8 }); await page.mouse.up();
  out.push(["after mouse drag of HIGH handle to 40", JSON.stringify(await st()), "labels:", JSON.stringify(await labels())]);
  // drag high further to 50
  h = await handles();
  await page.mouse.move(h[1].x, h[1].y); await page.mouse.down(); await page.mouse.move(xFor(50), track.y, { steps: 8 }); await page.mouse.up();
  out.push(["mouse drag HIGH to 50", JSON.stringify(await st())]);
  // drag low handle up to 35 (original lo=40 at first touch? lo was 40)
  h = await handles();
  await page.mouse.move(h[0].x, h[0].y); await page.mouse.down(); await page.mouse.move(xFor(25), track.y, { steps: 8 }); await page.mouse.up();
  out.push(["mouse drag LOW to 25", JSON.stringify(await st())]);
  // try to cross: drag low past high
  h = await handles();
  await page.mouse.move(h[0].x, h[0].y); await page.mouse.down(); await page.mouse.move(xFor(58), track.y, { steps: 8 }); await page.mouse.up();
  out.push(["drag LOW toward 58 (must stop at high=50)", JSON.stringify(await st())]);
  // track click nearest handle
  await page.mouse.click(xFor(20), track.y);
  out.push(["click track at 20 (moves low)", JSON.stringify(await st())]);
  await page.mouse.click(xFor(57), track.y);
  out.push(["click track at 57 (moves high)", JSON.stringify(await st())]);
  // keyboard
  h = await handles();
  await page.focus('[role="slider"]:nth-of-type(1)').catch(() => {});
  await page.evaluate(() => document.querySelectorAll('[role="slider"]')[0].focus());
  const before = await st();
  await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowLeft");
  out.push(["keyboard on LOW: before", JSON.stringify(before), "after Right,Right,Left", JSON.stringify(await st())]);
  await page.evaluate(() => document.querySelectorAll('[role="slider"]')[1].focus());
  await page.keyboard.press("ArrowLeft");
  out.push(["keyboard on HIGH ArrowLeft", JSON.stringify(await st())]);
  // touch drag via CDP
  const cdp = await page.target().createCDPSession();
  h = await handles();
  const tp = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
  const b4 = await st();
  await tp("touchStart", h[1].x, h[1].y);
  for (let i = 1; i <= 8; i++) await tp("touchMove", h[1].x + ((xFor(45) - h[1].x) * i) / 8, track.y);
  await tp("touchEnd");
  out.push(["touch drag HIGH: before", JSON.stringify(b4), "after (target 45)", JSON.stringify(await st())]);
  // snap (re-pick) then lock
  await page.click("#snap");
  out.push(["snap to car EPA 34 (lo=hi)", JSON.stringify(await st()), "labels:", JSON.stringify(await labels())]);
  h = await handles();
  await page.mouse.move(h[0].x, h[0].y); await page.mouse.down(); await page.mouse.move(xFor(40), track.y, { steps: 6 }); await page.mouse.up();
  out.push(["after snap (tied 34/34), drag up to 40 widens", JSON.stringify(await st())]);
  await page.click("#snap");
  h = await handles();
  await page.mouse.move(h[0].x, h[0].y); await page.mouse.down(); await page.mouse.move(xFor(28), track.y, { steps: 6 }); await page.mouse.up();
  out.push(["re-snap to 34/34, drag down to 28 widens", JSON.stringify(await st())]);
  await page.click("#snap");
  await page.click("#lock");
  h = await handles();
  await page.mouse.move(h[1].x, h[1].y); await page.mouse.down(); await page.mouse.move(xFor(55), track.y, { steps: 5 }); await page.mouse.up();
  out.push(["locked: drag ignored", JSON.stringify(await st())]);
  out.push(["aria sample", JSON.stringify(await handles())]);
  out.push(["page errors", JSON.stringify(errs)]);
  console.log(out.map((o) => o.join(" ")).join("\n"));
  await browser.close();
})();

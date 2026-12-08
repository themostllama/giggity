const puppeteer = require("puppeteer-core");
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.setViewport({ width: 420, height: 900 });
  const errs=[]; p.on("pageerror",e=>errs.push(String(e))); p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});
  await p.goto("file://"+__dirname+"/index2.html");
  await new Promise(r=>setTimeout(r,500));
  console.log(await p.evaluate(()=>document.body.innerText.slice(0,600)));
  console.log(await p.evaluate(()=>[...document.querySelectorAll("select")].map(s=>s.getAttribute("aria-label"))));
  console.log(errs);
  await b.close();
})();

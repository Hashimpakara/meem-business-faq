// Renders index.html frame by frame with Chromium.
//   node render.js stills 2 9 18 30 37 40 46 52   -> stills/t_<sec>.png (with placeholder background)
//   node render.js frames                          -> frames/00000.png ... (transparent overlay)
//   node render.js bg                              -> bg.png (placeholder presenter background only)
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const mode = process.argv[2];
const dir = __dirname;
const url = "file://" + path.join(dir, "index.html");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const { DURATION, FPS } = await page.evaluate(() => window.META);

  if (mode === "stills") {
    fs.mkdirSync(path.join(dir, "stills"), { recursive: true });
    await page.evaluate(() => document.body.classList.add("preview"));
    for (const s of process.argv.slice(3)) {
      await page.evaluate(t => window.render(t), Number(s));
      await page.screenshot({ path: path.join(dir, "stills", `t_${s}.png`) });
    }
  } else if (mode === "bg") {
    await page.evaluate(() => {
      document.body.classList.add("preview");
      for (const el of document.body.children) if (el.id !== "placeholder") el.style.display = "none";
    });
    await page.screenshot({ path: path.join(dir, "bg.png") });
  } else if (mode === "frames") {
    const out = path.join(dir, "frames");
    fs.mkdirSync(out, { recursive: true });
    const total = Math.round(DURATION * FPS);
    for (let i = 0; i < total; i++) {
      await page.evaluate(t => window.renderReal(t), i / FPS);
      await page.screenshot({ path: path.join(out, String(i).padStart(5, "0") + ".png"), omitBackground: true });
      if (i % 150 === 0) console.log(`frame ${i}/${total}`);
    }
  }
  await browser.close();
})();

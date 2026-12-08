import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const bad = [];
page.on("response", (res) => {
  if (res.status() >= 400) bad.push(`${res.status()} ${res.url()}`);
});
page.on("requestfailed", (req) => {
  bad.push(`FAILED ${req.url()} :: ${req.failure()?.errorText}`);
});

await page.goto("http://127.0.0.1:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(4000);
await page.evaluate(async () => {
  window.scrollTo(0, document.body.scrollHeight);
  await new Promise((r) => setTimeout(r, 1200));
  window.scrollTo(0, 0);
});
await page.waitForTimeout(2000);

const images = await page.evaluate(() =>
  Array.from(document.images).map((img) => ({
    currentSrc: img.currentSrc,
    src: img.getAttribute("src"),
    loaded: img.complete && img.naturalWidth > 0,
    naturalWidth: img.naturalWidth,
  })),
);

console.log(JSON.stringify({ bad, images }, null, 2));
await browser.close();

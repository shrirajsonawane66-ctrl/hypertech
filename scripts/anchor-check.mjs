import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const anchors = [
  "planning",
  "pcba",
  "smt-equipment",
  "through-hole",
  "optimization",
  "factory-setup",
  "product-selection",
  "project-coordination",
  "support",
];

await page.goto("http://127.0.0.1:3000/services", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(800);

const ids = await page.evaluate(() =>
  Array.from(document.querySelectorAll("[id]")).map((el) => el.id),
);

const checks = [];
for (const anchor of anchors) {
  await page.goto(`http://127.0.0.1:3000/services#${anchor}`, {
    waitUntil: "domcontentloaded",
  });
  await page.waitForTimeout(600);
  const result = await page.evaluate((id) => {
    const el = document.getElementById(id);
    if (!el) return { found: false };
    const rect = el.getBoundingClientRect();
    return {
      found: true,
      top: Math.round(rect.top),
      bottom: Math.round(rect.bottom),
      viewport: window.innerHeight,
    };
  }, anchor);
  checks.push({ anchor, ...result });
}

console.log(
  JSON.stringify(
    { missing: anchors.filter((a) => !ids.includes(a)), ids, checks },
    null,
    2,
  ),
);

await browser.close();

import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3000/about-us", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(800);
const text = await page.evaluate(() => document.querySelector("main")?.innerText ?? "");
console.log(text);
await browser.close();

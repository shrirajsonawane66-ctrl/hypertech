import { chromium } from "playwright";

/**
 * Home page smoke test: no horizontal overflow, intact landmarks and a
 * four-column footer at desktop (the approved Stitch layout).
 */

const base = "http://127.0.0.1:3000";
const browser = await chromium.launch();

for (const viewport of [
  { width: 1440, height: 900, label: "1440" },
  { width: 390, height: 844, label: "390" },
]) {
  const page = await browser.newPage({ viewport });
  const consoleErrors = [];
  const badResponses = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("response", (res) => {
    if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
  });

  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);

  const data = await page.evaluate(() => {
    const footer = document.querySelector("footer");
    const grid = footer?.querySelector("div");
    const columns = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 0;
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      sections: document.querySelectorAll("main section").length,
      footerColumns: columns,
      footerLinks: footer ? footer.querySelectorAll("a").length : 0,
      h1: document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim(),
    };
  });

  const overflowing = data.scrollWidth > viewport.width;
  console.log(
    JSON.stringify({
      viewport: viewport.label,
      ...data,
      overflowing,
      consoleErrors: consoleErrors.length,
      badResponses: badResponses.length,
    }),
  );

  await page.close();
}

await browser.close();

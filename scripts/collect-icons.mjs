import { chromium } from "playwright";

const base = "http://127.0.0.1:3000";
const routes = [
  "/",
  "/solutions",
  "/solutions/high-quality-smt-line-solutions",
  "/solutions/through-hole-automation",
  "/solutions/smart-component-storage",
  "/products",
  "/products/juki-jm-10",
  "/products/juki-jm-20",
  "/about-us",
  "/services",
  "/contact-us",
  "/discuss-project",
  "/this-path-does-not-exist",
];

const browser = await chromium.launch();
const names = new Set();

async function collect(page) {
  const found = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".material-symbols-outlined")).map((el) =>
      el.textContent.trim(),
    ),
  );
  for (const name of found) names.add(name);
}

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base + route, { waitUntil: "networkidle" });
  await collect(page);

  // Open the desktop Solutions disclosure.
  const solutionsButton = page.locator('button[aria-controls="solutions-menu"]');
  if (await solutionsButton.count()) {
    await solutionsButton.click();
    await collect(page);
  }
  await page.close();
}

// Mobile navigation and its solutions accordion.
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(base + "/", { waitUntil: "networkidle" });
const menuButton = mobile.locator('button[aria-label="Open navigation"]');
if (await menuButton.count()) {
  await menuButton.click();
  await mobile.waitForTimeout(200);
  await collect(mobile);
  const mobileSolutions = mobile.locator('button[aria-controls="mobile-solutions"]');
  if (await mobileSolutions.count()) {
    await mobileSolutions.click();
    await mobile.waitForTimeout(200);
    await collect(mobile);
  }
}

console.log([...names].sort().join("\n"));
await browser.close();

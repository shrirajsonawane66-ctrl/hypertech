import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("screenshots");
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const results = {};

for (const viewport of [
  { width: 1440, height: 900, label: "1440" },
  { width: 390, height: 844, label: "390" },
]) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });
  const badResponses = [];
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("response", (res) => {
    if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
  });

  await page.goto("http://127.0.0.1:3000/about-us", {
    waitUntil: "domcontentloaded",
  });
  await page.waitForTimeout(2500);
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);

  const file = path.join(outDir, `site-about-${viewport.label}.png`);
  await page.screenshot({ path: file, fullPage: true });

  const data = await page.evaluate(() => {
    const box = (el) => {
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      return {
        x: Math.round(rect.x),
        y: Math.round(rect.y + window.scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    };
    const style = (el, props) => {
      if (!el) return null;
      const computed = getComputedStyle(el);
      return Object.fromEntries(props.map((p) => [p, computed[p]]));
    };

    const h1 = document.querySelector("h1");
    const h2s = Array.from(document.querySelectorAll("h2"));
    const activeNav = document.querySelector('header nav a[aria-current="page"]');

    return {
      title: document.title,
      description:
        document.querySelector('meta[name="description"]')?.getAttribute("content") ??
        null,
      canonical:
        document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      viewport: { width: innerWidth, height: innerHeight },
      document: {
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
      },
      activeNav: activeNav?.textContent?.trim() ?? null,
      headings: {
        h1: h1?.textContent?.replace(/\s+/g, " ").trim() ?? null,
        h2: h2s.map((h) => h.textContent?.replace(/\s+/g, " ").trim()),
      },
      boxes: {
        header: box(document.querySelector("header")),
        h1: box(h1),
        hero: box(h1?.closest("section")),
        story: box(
          document.querySelector('section[aria-labelledby="about-story-title"]'),
        ),
        mission: box(
          document.querySelector('section[aria-labelledby="about-mission-title"]'),
        ),
        expertise: box(
          document.querySelector('section[aria-labelledby="about-expertise-title"]'),
        ),
        why: box(document.querySelector('section[aria-labelledby="about-why-title"]')),
        cta: box(document.querySelector("main > div > section:last-child")),
      },
      styles: {
        h1: style(h1, [
          "fontFamily",
          "fontSize",
          "fontWeight",
          "lineHeight",
          "letterSpacing",
          "color",
        ]),
        body: style(document.body, [
          "fontFamily",
          "fontSize",
          "color",
          "backgroundColor",
        ]),
      },
      images: Array.from(document.images).map((img) => ({
        loaded: img.complete && img.naturalWidth > 0,
        naturalWidth: img.naturalWidth,
        alt: img.alt,
      })),
      links: Array.from(document.querySelectorAll("main a")).map((a) => ({
        text: a.textContent?.replace(/\s+/g, " ").trim(),
        href: a.getAttribute("href"),
      })),
    };
  });

  results[viewport.label] = { ...data, consoleErrors, badResponses, screenshot: file };
  await page.close();
}

await browser.close();

// Mobile drawer state on the About route
const mobile = await chromium.launch();
const page = await mobile.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://127.0.0.1:3000/about-us", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(800);
await page.getByRole("button", { name: "Open navigation" }).click();
const aboutActive = await page
  .getByRole("dialog")
  .getByRole("link", { name: "About Us", exact: true })
  .getAttribute("aria-current");
const drawerVisible = await page.getByRole("dialog").isVisible();
await page.keyboard.press("Escape");
const drawerClosed = (await page.getByRole("dialog").count()) === 0;
await mobile.close();

results.interactions = { aboutActive, drawerVisible, drawerClosed };

await writeFile(
  path.join(outDir, "about-fidelity.json"),
  JSON.stringify(results, null, 2),
  "utf8",
);
console.log(JSON.stringify(results.interactions, null, 2));

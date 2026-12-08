import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("screenshots");
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

const targets = [
  { name: "ref", url: "http://127.0.0.1:4173/code.html" },
  { name: "site", url: "http://127.0.0.1:3000/" },
];

const results = {};

for (const target of targets) {
  for (const viewport of [
    { width: 1440, height: 900, label: "1440" },
    { width: 390, height: 844, label: "390" },
  ]) {
    const page = await browser.newPage({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    const consoleErrors = [];
    const badResponses = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(String(err)));
    page.on("response", (res) => {
      if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
    });

    await page.goto(target.url, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(3500);

    // Trigger lazy-loaded images before the full-page capture.
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);

    const file = path.join(outDir, `${target.name}-home-${viewport.label}.png`);
    await page.screenshot({ path: file, fullPage: true });

    const data = await page.evaluate(() => {
      function pickElement(text, selector = "section") {
        const nodes = Array.from(document.querySelectorAll(selector));
        return nodes.find((node) => (node.textContent ?? "").includes(text)) ?? null;
      }

      function box(el) {
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          x: Math.round(rect.x * 10) / 10,
          y: Math.round(rect.y * 10) / 10,
          width: Math.round(rect.width * 10) / 10,
          height: Math.round(rect.height * 10) / 10,
        };
      }

      function style(el, props) {
        if (!el) return null;
        const computed = getComputedStyle(el);
        return Object.fromEntries(props.map((prop) => [prop, computed[prop]]));
      }

      const header = document.querySelector("header");
      const headerInner = header?.querySelector("div");
      const h1 = document.querySelector("h1");
      const hero = h1?.closest("section");
      const intro = pickElement("Established Expertise");
      const expertise = pickElement("Our Areas of Expertise");
      const why = pickElement("Competitive Advantage");
      const offerings = pickElement("Tailored Offerings");
      const process = pickElement("Step-by-Step Methodology");
      const cta = pickElement("Planning Your Next SMT Manufacturing Project");
      const expertiseCard = Array.from(document.querySelectorAll("h3")).find((node) =>
        node.textContent?.includes("SMT Production Line Planning"),
      )?.parentElement?.parentElement;
      const introStat = intro?.querySelector(".grid > div");
      const heroCta = Array.from(document.querySelectorAll("a")).find((node) =>
        node.textContent?.includes("Explore Our Solutions"),
      );
      const primaryButton = header?.querySelector(
        'a[href="#"], a[href="/discuss-project"]',
      );

      return {
        title: document.title,
        viewport: { width: innerWidth, height: innerHeight },
        document: {
          scrollWidth: document.documentElement.scrollWidth,
          scrollHeight: document.documentElement.scrollHeight,
        },
        images: Array.from(document.images).map((img) => ({
          src: img.currentSrc,
          loaded: img.complete && img.naturalWidth > 0,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
        })),
        boxes: {
          header: box(header),
          headerInner: box(headerInner),
          hero: box(hero),
          h1: box(h1),
          intro: box(intro),
          expertise: box(expertise),
          expertiseCard: box(expertiseCard),
          why: box(why),
          offerings: box(offerings),
          process: box(process),
          cta: box(cta),
          heroCta: box(heroCta),
          primaryButton: box(primaryButton),
          introStat: box(introStat),
        },
        styles: {
          body: style(document.body, [
            "fontFamily",
            "fontSize",
            "lineHeight",
            "color",
            "backgroundColor",
          ]),
          header: style(header, [
            "position",
            "height",
            "backgroundColor",
            "backdropFilter",
          ]),
          h1: style(h1, [
            "fontFamily",
            "fontSize",
            "fontWeight",
            "lineHeight",
            "letterSpacing",
            "color",
          ]),
          heroCta: style(heroCta, [
            "backgroundColor",
            "color",
            "fontSize",
            "borderRadius",
            "paddingTop",
            "paddingBottom",
            "paddingLeft",
            "paddingRight",
          ]),
          expertiseCard: style(expertiseCard, [
            "backgroundColor",
            "borderRadius",
            "paddingTop",
            "paddingRight",
            "paddingBottom",
            "paddingLeft",
            "boxShadow",
          ]),
          introStat: style(introStat, [
            "backgroundColor",
            "borderRadius",
            "paddingTop",
            "paddingLeft",
          ]),
        },
      };
    });

    results[`${target.name}-${viewport.label}`] = {
      ...data,
      consoleErrors,
      badResponses,
      screenshot: file,
    };
    await page.close();
  }
}

// Interaction checks on the built site
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://127.0.0.1:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(1000);
await page.getByRole("button", { name: "Open navigation" }).click();
const drawerVisible = await page.getByRole("dialog").isVisible();
await page.keyboard.press("Escape");
const drawerClosed = (await page.getByRole("dialog").count()) === 0;
await page.close();

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto("http://127.0.0.1:3000/", { waitUntil: "domcontentloaded" });
await desktop.waitForTimeout(1000);
await desktop.getByRole("button", { name: "Solutions" }).hover();
await desktop.waitForTimeout(500);
const solutionsVisible = await desktop
  .getByRole("link", { name: "Through-Hole Automation" })
  .isVisible();
await desktop.close();

results.interactions = { drawerVisible, drawerClosed, solutionsVisible };

await browser.close();
await writeFile(
  path.join(outDir, "fidelity.json"),
  JSON.stringify(results, null, 2),
  "utf8",
);
console.log("wrote screenshots/fidelity.json");

import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("screenshots");
await mkdir(outDir, { recursive: true });

const base = "http://127.0.0.1:3000";
const pages = [
  { slug: "index", url: "/solutions" },
  { slug: "smt", url: "/solutions/high-quality-smt-line-solutions" },
  { slug: "through-hole", url: "/solutions/through-hole-automation" },
  { slug: "storage", url: "/solutions/smart-component-storage" },
  { slug: "services", url: "/services" },
];

const browser = await chromium.launch();
const results = {};

for (const pageDef of pages) {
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

    await page.goto(`${base}${pageDef.url}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);

    const file = path.join(
      outDir,
      `site-solutions-${pageDef.slug}-${viewport.label}.png`,
    );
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
      const text = (el) => el?.textContent?.replace(/\s+/g, " ").trim() ?? null;
      const h1 = document.querySelector("h1");
      return {
        title: document.title,
        description:
          document.querySelector('meta[name="description"]')?.getAttribute("content") ??
          null,
        canonical:
          document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
        activeNav: text(document.querySelector('header nav [aria-current="page"]')),
        headings: {
          h1: text(h1),
          h2: Array.from(document.querySelectorAll("h2")).map(text),
        },
        breadcrumb: Array.from(
          document.querySelectorAll(
            'nav[aria-label="Breadcrumb"] a, nav[aria-label="Breadcrumb"] span',
          ),
        ).map(text),
        document: {
          scrollWidth: document.documentElement.scrollWidth,
          scrollHeight: document.documentElement.scrollHeight,
        },
        boxes: {
          hero: box(h1?.closest("section")),
          h1: box(h1),
        },
        images: Array.from(document.images).map((img) => ({
          loaded: img.complete && img.naturalWidth > 0,
          naturalWidth: img.naturalWidth,
          alt: img.alt,
        })),
        productCards: Array.from(document.querySelectorAll("main article")).map(
          (article) => {
            const heading = article.querySelector("h3");
            const link = article.querySelector('a[href^="/products/"]');
            return {
              name: text(heading),
              href: link?.getAttribute("href") ?? null,
            };
          },
        ),
        mainLinks: Array.from(document.querySelectorAll("main a")).map((a) => ({
          text: text(a),
          href: a.getAttribute("href"),
        })),
      };
    });

    results[`${pageDef.slug}-${viewport.label}`] = {
      ...data,
      consoleErrors,
      badResponses,
      screenshot: file,
    };
    await page.close();
  }
}

// Unknown solution slug should 404.
const notFoundPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const notFoundResponse = await notFoundPage.goto(`${base}/solutions/does-not-exist`, {
  waitUntil: "domcontentloaded",
});
results.unknownSlugStatus = notFoundResponse?.status() ?? null;
await notFoundPage.close();

await browser.close();
await writeFile(
  path.join(outDir, "solutions-fidelity.json"),
  JSON.stringify(results, null, 2),
  "utf8",
);
console.log("wrote screenshots/solutions-fidelity.json");

import { chromium } from "playwright";

/**
 * Phase 8 harness: SEO metadata, structured data, sitemap health and a
 * pragmatic accessibility sweep across every public route.
 *
 * Run against a production server: `npm start -- -p 3000`.
 */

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
];

const browser = await chromium.launch();

function summarize(name, issues) {
  return { name, ok: issues.length === 0, issues };
}

const pageChecks = [];
const consoleErrors = [];
const badResponses = [];

for (const route of routes) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push({ route, text: message.text() });
    }
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      badResponses.push({ route, url: response.url(), status: response.status() });
    }
  });

  const response = await page.goto(base + route, { waitUntil: "networkidle" });
  const status = response?.status() ?? 0;

  const result = await page.evaluate(() => {
    const issues = [];

    // ---- Metadata ------------------------------------------------------
    const title = document.title?.trim() ?? "";
    if (!title) issues.push("missing <title>");
    if (title.length > 65) issues.push(`title is ${title.length} chars (>65)`);

    const description = document
      .querySelector('meta[name="description"]')
      ?.getAttribute("content")
      ?.trim();
    if (!description) issues.push("missing meta description");
    else if (description.length > 170)
      issues.push(`description is ${description.length} chars (>170)`);

    const canonical = document
      .querySelector('link[rel="canonical"]')
      ?.getAttribute("href");
    if (!canonical) issues.push("missing canonical link");

    const lang = document.documentElement.getAttribute("lang");
    if (!lang) issues.push("missing <html lang>");

    const robots = document.querySelector('meta[name="robots"]')?.getAttribute("content");
    if (robots && /noindex/i.test(robots)) issues.push("page is noindex");

    // ---- Headings ------------------------------------------------------
    const headings = Array.from(
      document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
    ).filter((h) => h.offsetParent !== null || h.getClientRects().length > 0);
    const h1s = headings.filter((h) => h.tagName === "H1");
    if (h1s.length !== 1) issues.push(`expected one h1, found ${h1s.length}`);
    let previous = 0;
    for (const heading of headings) {
      const level = Number(heading.tagName[1]);
      if (previous && level > previous + 1) {
        issues.push(
          `heading jump ${heading.tagName} after H${previous}: "${heading.textContent.trim().slice(0, 40)}"`,
        );
      }
      previous = level;
    }

    // ---- Landmarks -----------------------------------------------------
    if (!document.querySelector("header")) issues.push("missing <header> landmark");
    if (!document.querySelector("footer")) issues.push("missing <footer> landmark");
    if (!document.querySelector("main")) issues.push("missing <main> landmark");
    if (!document.querySelector("nav")) issues.push("missing <nav> landmark");

    // ---- Images --------------------------------------------------------
    const images = Array.from(document.querySelectorAll("img"));
    const missingAlt = images.filter((img) => !img.hasAttribute("alt"));
    if (missingAlt.length)
      issues.push(
        `${missingAlt.length} <img> without alt: ${missingAlt
          .slice(0, 3)
          .map((img) => img.getAttribute("src"))
          .join(", ")}`,
      );

    // ---- Accessible names ---------------------------------------------
    const nameOf = (el) =>
      (
        el.getAttribute("aria-label") ||
        el.getAttribute("title") ||
        el.textContent ||
        el.getAttribute("alt") ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim();
    const namelessInteractives = Array.from(
      document.querySelectorAll("a[href], button"),
    ).filter((el) => el.offsetParent !== null && nameOf(el) === "");
    if (namelessInteractives.length)
      issues.push(
        `${namelessInteractives.length} link/button without an accessible name`,
      );

    // ---- Duplicate ids -------------------------------------------------
    const ids = new Map();
    for (const el of document.querySelectorAll("[id]")) {
      ids.set(el.id, (ids.get(el.id) ?? 0) + 1);
    }
    const duplicates = [...ids.entries()].filter(([, count]) => count > 1);
    if (duplicates.length)
      issues.push(
        `duplicate ids: ${duplicates
          .map(([id]) => id)
          .slice(0, 5)
          .join(", ")}`,
      );

    // ---- Tables --------------------------------------------------------
    const tables = Array.from(document.querySelectorAll("table"));
    for (const [index, table] of tables.entries()) {
      if (!table.querySelector("caption")) issues.push(`table ${index} has no <caption>`);
      if (!table.querySelector("th")) issues.push(`table ${index} has no <th>`);
      const thScope = Array.from(table.querySelectorAll("th")).filter(
        (th) => !th.getAttribute("scope"),
      );
      if (thScope.length)
        issues.push(`table ${index} has ${thScope.length} th without scope`);
    }

    // ---- Structured data ----------------------------------------------
    const ldScripts = Array.from(
      document.querySelectorAll('script[type="application/ld+json"]'),
    );
    const ldTypes = [];
    for (const script of ldScripts) {
      try {
        const data = JSON.parse(script.textContent);
        ldTypes.push(data["@type"] ?? "unknown");
      } catch {
        issues.push("invalid JSON-LD payload");
      }
    }

    // ---- Contrast (informational; opaque backgrounds only) ------------
    function parseRgb(value) {
      const match = value.match(/rgba?\(([^)]+)\)/);
      if (!match) return null;
      const parts = match[1].split(",").map((p) => parseFloat(p));
      return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
    }
    function luminance({ r, g, b }) {
      const channel = (c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
    }
    function ratio(a, b) {
      const l1 = luminance(a);
      const l2 = luminance(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }
    const contrastSamples = [];
    const seen = new Set();
    for (const el of document.querySelectorAll(
      "p, span, a, li, h1, h2, h3, h4, label, td, th",
    )) {
      if (el.offsetParent === null && el.getClientRects().length === 0) continue;
      const text = el.textContent?.trim();
      if (!text || el.children.length > 0) continue;
      const style = getComputedStyle(el);
      const fg = parseRgb(style.color);
      if (!fg) continue;
      let node = el;
      let bg = null;
      while (node) {
        const raw = getComputedStyle(node).backgroundColor;
        const parsed = parseRgb(raw);
        if (parsed && parsed.a >= 0.9) {
          bg = parsed;
          break;
        }
        node = node.parentElement;
      }
      if (!bg) continue;
      const size = parseFloat(style.fontSize);
      const bold = Number(style.fontWeight) >= 700;
      const large = size >= 24 || (size >= 18.66 && bold);
      const value = ratio(fg, bg);
      const threshold = large ? 3 : 4.5;
      const key = `${style.color}|${rawKey(bg)}|${large}`;
      if (value < threshold && !seen.has(key)) {
        seen.add(key);
        contrastSamples.push({
          text: text.slice(0, 48),
          color: style.color,
          bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
          ratio: Number(value.toFixed(2)),
          fontSize: size,
        });
      }
    }
    function rawKey(bg) {
      return `${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)}`;
    }

    // ---- Landmark counts / structure ----------------------------------
    return {
      issues,
      titleLength: title.length,
      descriptionLength: description?.length ?? 0,
      canonical,
      lang,
      h1Count: h1s.length,
      headings: headings.map((h) => h.tagName),
      imageCount: images.length,
      tableCount: tables.length,
      ldTypes,
      contrastSamples: contrastSamples.slice(0, 8),
    };
  });

  pageChecks.push({ route, status, ...result, ...summarize(route, result.issues) });

  await context.close();
}

// ---- Sitemap health -------------------------------------------------------
const sitemapXml = await (await fetch(`${base}/sitemap.xml`)).text();
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapResults = [];
for (const url of sitemapUrls) {
  const response = await fetch(url);
  sitemapResults.push({ url, status: response.status });
}

// ---- Share image dimensions ----------------------------------------------
const shareImages = [];
for (const path of ["/opengraph-image", "/twitter-image"]) {
  const response = await fetch(base + path);
  const contentType = response.headers.get("content-type");
  const buffer = Buffer.from(await response.arrayBuffer());
  // PNG IHDR: width/height at byte offsets 16 and 20.
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  shareImages.push({
    path,
    status: response.status,
    contentType,
    width,
    height,
    bytes: buffer.length,
  });
}

const report = {
  pageChecks,
  consoleErrors,
  badResponses,
  sitemap: {
    count: sitemapUrls.length,
    allOk: sitemapResults.every((r) => r.status === 200),
    failures: sitemapResults.filter((r) => r.status !== 200),
  },
  shareImages,
};

const json = JSON.stringify(report, null, 2);
if (process.env.SEO_A11Y_OUT) {
  const { writeFile } = await import("node:fs/promises");
  await writeFile(process.env.SEO_A11Y_OUT, json, "utf8");
  console.log(`Wrote ${process.env.SEO_A11Y_OUT}`);
} else {
  console.log(json);
}

await browser.close();

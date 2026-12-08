import { chromium } from "playwright";

/**
 * Lightweight runtime budget check for the Home page at desktop and mobile
 * widths: LCP, CLS and total transferred bytes (document + subresources).
 */

const base = "http://127.0.0.1:3000";

const browser = await chromium.launch();

for (const viewport of [
  { width: 1440, height: 900, label: "1440" },
  { width: 390, height: 844, label: "390" },
]) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();

  await page.addInitScript(() => {
    window.__perf = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const last = entries[entries.length - 1];
      if (last) window.__perf.lcp = last.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__perf.cls += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  const metrics = await page.evaluate(() => {
    const resources = performance.getEntriesByType("resource");
    const byType = {};
    for (const entry of resources) {
      const url = entry.name;
      const type = /\.woff2?/.test(url)
        ? "font"
        : /\.(webp|png|jpe?g|svg|avif)/.test(url)
          ? "image"
          : /\.js/.test(url)
            ? "script"
            : /\.css/.test(url)
              ? "style"
              : "other";
      byType[type] = (byType[type] ?? 0) + (entry.transferSize || 0);
    }
    const nav = performance.getEntriesByType("navigation")[0];
    return {
      lcp: Math.round(window.__perf.lcp),
      cls: Number(window.__perf.cls.toFixed(3)),
      documentBytes: nav?.transferSize ?? 0,
      resourceBytes: Object.fromEntries(
        Object.entries(byType).map(([key, value]) => [key, Math.round(value / 1024)]),
      ),
      totalKb: Math.round(
        ((nav?.transferSize ?? 0) +
          resources.reduce((sum, entry) => sum + (entry.transferSize || 0), 0)) /
          1024,
      ),
    };
  });

  console.log(JSON.stringify({ viewport: viewport.label, ...metrics }));
  await context.close();
}

await browser.close();

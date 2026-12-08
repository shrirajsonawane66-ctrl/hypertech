import { chromium } from "playwright";

/**
 * Verifies the subset Material Symbols font actually renders ligatures:
 * a loaded icon glyph is roughly square (24px), whereas a missing ligature or
 * missing font falls back to literal text and is much wider.
 */

const base = "http://127.0.0.1:3000";
const routes = ["/", "/products/juki-jm-10", "/contact-us", "/discuss-project"];

const browser = await chromium.launch();
const fontResponses = [];

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("response", (response) => {
    if (response.url().includes("material-symbols-outlined.woff2")) {
      fontResponses.push({
        route,
        status: response.status(),
        type: response.headers()["content-type"],
      });
    }
  });

  await page.goto(base + route, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  const result = await page.evaluate(() => {
    const fontLoaded = document.fonts.check('24px "Material Symbols Outlined"');
    const spans = Array.from(
      document.querySelectorAll(".material-symbols-outlined"),
    ).filter((el) => el.getClientRects().length > 0);

    const widths = spans.map((el) => ({
      text: el.textContent.trim().slice(0, 32),
      width: Math.round(el.getBoundingClientRect().width),
    }));
    const suspicious = widths.filter((item) => item.width > 40);

    // Compare a known icon's width against the same text in the page font.
    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined";
    icon.textContent = "arrow_forward";
    icon.style.position = "absolute";
    icon.style.visibility = "hidden";
    const plain = document.createElement("span");
    plain.textContent = "arrow_forward";
    plain.style.position = "absolute";
    plain.style.visibility = "hidden";
    document.body.append(icon, plain);
    const iconWidth = Math.round(icon.getBoundingClientRect().width);
    const plainWidth = Math.round(plain.getBoundingClientRect().width);
    icon.remove();
    plain.remove();

    return {
      fontLoaded,
      iconCount: spans.length,
      suspicious,
      iconWidth,
      plainWidth,
    };
  });

  console.log(
    JSON.stringify({
      route,
      ...result,
      fontResponses: fontResponses.filter((f) => f.route === route),
    }),
  );
  await page.close();
}

await browser.close();

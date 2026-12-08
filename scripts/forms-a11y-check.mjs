import { chromium } from "playwright";

const base = "http://127.0.0.1:3000";
const browser = await chromium.launch();

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${base}/contact-us`, { waitUntil: "domcontentloaded" });
await page.waitForSelector("main form");

const empty = await page.evaluate(() => {
  const form = document.querySelector("main form");
  return {
    prefilledType: form.querySelector('select[name="enquiryType"]').value,
    hasProductBox: document.body.innerText.includes("Product of interest"),
    labels: Array.from(form.querySelectorAll("label")).map((l) =>
      l.textContent.replace(/\s+/g, " ").trim(),
    ),
    inputsWithoutLabel: Array.from(
      form.querySelectorAll("input:not([type=hidden]), select, textarea"),
    )
      .filter((el) => {
        if (el.name === "website") return false;
        const id = el.id;
        return !id || !form.querySelector(`label[for="${id}"]`);
      })
      .map((el) => el.name),
  };
});

await page.click('button[type="submit"]');
await page.waitForTimeout(400);

const afterValidation = await page.evaluate(() => {
  const active = document.activeElement;
  return {
    activeRole: active?.getAttribute("role"),
    activeIsAlert: active?.getAttribute("role") === "alert",
    invalidCount: document.querySelectorAll('[aria-invalid="true"]').length,
    describedCount: document.querySelectorAll("[aria-describedby]").length,
    errorText: Array.from(document.querySelectorAll("form p.text-error")).map((p) =>
      p.textContent.trim(),
    ),
  };
});

const metrics = await page.evaluate(() => {
  const form = document.querySelector("main form");
  const input = form.querySelector('input[name="name"]');
  const button = form.querySelector('button[type="submit"]');
  const card = getComputedStyle(form);
  const inputStyle = getComputedStyle(input);
  const buttonStyle = getComputedStyle(button);
  return {
    cardBg: card.backgroundColor,
    cardRadius: card.borderRadius,
    cardBorder: card.borderColor,
    inputHeight: Math.round(input.getBoundingClientRect().height),
    inputRadius: inputStyle.borderRadius,
    buttonHeight: Math.round(button.getBoundingClientRect().height),
    buttonRadius: buttonStyle.borderRadius,
    buttonBg: buttonStyle.backgroundColor,
  };
});

// Mobile: focus states and horizontal fit of every control.
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(`${base}/discuss-project`, { waitUntil: "domcontentloaded" });
await mobile.waitForSelector("main form");
const mobileFit = await mobile.evaluate(() => {
  const form = document.querySelector("main form");
  const formRect = form.getBoundingClientRect();
  const controls = Array.from(
    form.querySelectorAll("input:not([type=hidden]), select, textarea"),
  ).filter((el) => el.name !== "website");
  return {
    formWidth: Math.round(formRect.width),
    overflowing: controls
      .filter((el) => el.getBoundingClientRect().right > formRect.right + 1)
      .map((el) => el.name),
    controlHeights: controls.map(
      (el) => `${el.name}:${Math.round(el.getBoundingClientRect().height)}`,
    ),
  };
});

console.log(JSON.stringify({ empty, afterValidation, metrics, mobileFit }, null, 2));

await browser.close();

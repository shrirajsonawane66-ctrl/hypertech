import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("screenshots");
await mkdir(outDir, { recursive: true });

const base = "http://127.0.0.1:3000";
const browser = await chromium.launch();
const results = { pages: {}, api: {}, rateLimit: {} };

async function inspectPage(url, viewport, slug) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });
  const consoleErrors = [];
  const badResponses = [];
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const location = msg.location()?.url ?? "";
    consoleErrors.push(location ? `${msg.text()} (${location})` : msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("response", (res) => {
    if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
  });

  await page.goto(`${base}${url}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1800);
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);

  const file = path.join(outDir, `site-${slug}-${viewport.width}.png`);
  await page.screenshot({ path: file, fullPage: true });

  const data = await page.evaluate(() => {
    const text = (el) => el?.textContent?.replace(/\s+/g, " ").trim() ?? null;
    const form = document.querySelector("main form");
    return {
      title: document.title,
      canonical:
        document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      h1: text(document.querySelector("h1")),
      h2: Array.from(document.querySelectorAll("h2")).map(text),
      description:
        document.querySelector('meta[name="description"]')?.getAttribute("content") ??
        null,
      activeNav: text(document.querySelector('header nav [aria-current="page"]')),
      document: {
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
      },
      form: form
        ? {
            fields: Array.from(form.elements).map((el) => ({
              name: el.getAttribute("name"),
              tag: el.tagName.toLowerCase(),
              type: el.getAttribute("type"),
              value: el.value ?? null,
              required: el.hasAttribute("required"),
            })),
            submitLabel: text(form.querySelector('button[type="submit"]')),
          }
        : null,
      productBox: text(
        Array.from(document.querySelectorAll("div")).find((el) =>
          el.textContent?.includes("Product of interest"),
        ),
      ),
      images: Array.from(document.images).map((img) => ({
        loaded: img.complete && img.naturalWidth > 0,
        src: img.getAttribute("src"),
      })),
    };
  });

  results.pages[slug] = {
    ...data,
    url,
    viewport: viewport.width,
    consoleErrors: consoleErrors.filter((entry) => !/privacy-policy|\/terms/.test(entry)),
    badResponses: badResponses.filter((entry) => !/privacy-policy|\/terms/.test(entry)),
    screenshot: file,
  };

  await page.close();
}

for (const [slug, url] of [
  ["contact", "/contact-us?type=technology-upgrade&product=juki-jm-20"],
  ["discuss", "/discuss-project?type=line-expansion"],
  ["product", "/products/juki-jm-20"],
]) {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await inspectPage(url, viewport, `${slug}-${viewport.width}`);
  }
}

// --- UI submission flows ---------------------------------------------------
async function submitFlow({ url, variant, viewport, fill }) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: 900 },
  });
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const location = msg.location()?.url ?? "";
    consoleErrors.push(location ? `${msg.text()} (${location})` : msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  await page.goto(`${base}${url}`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("main form", { timeout: 10_000 });
  await page.waitForTimeout(500);

  const out = { url, variant, consoleErrors };

  if (variant === "contact") {
    // Client-side validation: empty submit must not reach the API.
    await page.click('button[type="submit"]');
    await page.waitForTimeout(400);
    out.validation = await page.evaluate(() => ({
      alert: document.querySelector('[role="alert"]')?.textContent?.trim() ?? null,
      errorCount: document.querySelectorAll("form p.text-error").length,
      hasSuccess: document.body.innerText.includes("Enquiry received"),
    }));
  }

  await fill(page);
  await page.click('button[type="submit"]');
  await page.waitForFunction(
    () => document.body.innerText.includes("Enquiry received"),
    undefined,
    { timeout: 15_000 },
  );

  out.success = await page.evaluate(() => {
    const text = document.body.innerText;
    const match = text.match(/ENQ-[A-Z0-9]+/);
    return {
      reference: match ? match[0] : null,
      hasResetButton: text.includes("Send another enquiry"),
      productShown: text.includes("JM-20"),
    };
  });

  if (variant === "contact") {
    await page.click("text=Send another enquiry");
    await page.waitForTimeout(300);
    out.reset = await page.evaluate(() => {
      const form = document.querySelector("main form");
      return {
        formBack: Boolean(form),
        nameValue: form?.querySelector('input[name="name"]')?.value ?? null,
        successGone: !document.body.innerText.includes("Enquiry received"),
      };
    });
  }

  await page.close();
  return out;
}

const contactFill = async (page) => {
  await page.fill('input[name="name"]', "Priya Raman");
  await page.fill('input[name="company"]', "Example Electronics");
  await page.fill('input[name="email"]', "priya@example.com");
  await page.fill('input[name="phone"]', "+91 98765 43210");
  await page.fill(
    'textarea[name="message"]',
    "We are reviewing an SMT line upgrade and would like guidance on equipment selection.",
  );
  await page.check('input[name="consent"]');
};

results.pages["submit-contact"] = await submitFlow({
  url: "/contact-us?type=technology-upgrade",
  variant: "contact",
  viewport: { width: 1440 },
  fill: contactFill,
});

results.pages["submit-discuss"] = await submitFlow({
  url: "/discuss-project?type=line-expansion",
  variant: "discuss",
  viewport: { width: 1440 },
  fill: async (page) => {
    await page.fill('input[name="name"]', "Test Engineer");
    await page.fill('input[name="company"]', "Example Manufacturing");
    await page.fill('input[name="email"]', "engineer@example.com");
    await page.selectOption('select[name="timeline"]', "1–3 months");
    await page.fill('input[name="boardSize"]', "410 × 250 mm");
    await page.fill('input[name="annualVolume"]', "20,000 boards per month");
    await page.fill(
      'textarea[name="currentSetup"]',
      "Two existing SMT lines with manual through-hole assembly.",
    );
    await page.fill(
      'textarea[name="message"]',
      "We need to add capacity for a new product family with mixed SMT and through-hole content.",
    );
    await page.check('input[name="consent"]');
  },
});

results.pages["submit-product"] = await submitFlow({
  url: "/products/juki-jm-20",
  variant: "product",
  viewport: { width: 1440 },
  fill: async (page) => {
    await page.fill('input[name="name"]', "Product Engineer");
    await page.fill('input[name="company"]', "Example EMS");
    await page.fill('input[name="email"]', "product@example.com");
    await page.fill(
      'textarea[name="message"]',
      "Please confirm the JM-20 configuration for 800 × 360 mm double-clamped boards.",
    );
    await page.check('input[name="consent"]');
  },
});

// --- Anchor behaviour ------------------------------------------------------
for (const [slug, url, label] of [
  ["contact", "/contact-us", "Start an Enquiry"],
  ["product", "/products/juki-jm-20", "Request an Enquiry"],
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${base}${url}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);

  const link = page.locator("main a", { hasText: label }).first();
  const linkHref = (await link.count()) > 0 ? await link.getAttribute("href") : null;
  if (linkHref) await link.click();
  await page.waitForTimeout(900);

  results.pages[`anchor-${slug}`] = {
    linkHref,
    ...(await page.evaluate(() => {
      const target =
        document.getElementById("enquiry-form") ?? document.getElementById("enquiry");
      return {
        found: Boolean(target),
        top: target ? Math.round(target.getBoundingClientRect().top) : null,
        hasForm: Boolean(target?.querySelector("form")),
        hash: window.location.hash,
        scrollY: Math.round(window.scrollY),
      };
    })),
  };
  await page.close();
}

// --- API behaviour ---------------------------------------------------------
async function post(body, headers = {}) {
  const response = await fetch(`${base}/api/enquiry`, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  const json = await response.json().catch(() => null);
  return { status: response.status, json };
}

const validEnquiry = {
  name: "API Test",
  company: "Example Corp",
  email: "api@example.com",
  phone: "+44 20 7946 0000",
  enquiryType: "new-smt-line",
  product: "juki-jm-10",
  message: "Testing the enquiry endpoint with a complete payload.",
  timeline: "",
  boardSize: "",
  annualVolume: "",
  currentSetup: "",
  consent: true,
  website: "",
  source: "/contact-us",
};

results.api.valid = await post(validEnquiry);
results.api.invalid = await post({ ...validEnquiry, email: "nope" });
results.api.honeypot = await post({ ...validEnquiry, website: "https://spam.example" });
results.api.wrongContentType = await post(JSON.stringify(validEnquiry), {
  "content-type": "text/plain",
});
results.api.badOrigin = await post(validEnquiry, {
  origin: "https://evil.example",
});
results.api.unknownProduct = await post({ ...validEnquiry, product: "not-a-product" });

const getResponse = await fetch(`${base}/api/enquiry`);
results.api.getMethod = { status: getResponse.status };

// --- Rate limiting --------------------------------------------------------
const statuses = [];
for (let i = 0; i < 16; i += 1) {
  const response = await fetch(`${base}/api/enquiry`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      // Same forwarded address every time, so this run exercises one bucket.
      "x-forwarded-for": "198.51.100.77",
    },
    body: JSON.stringify({ ...validEnquiry, email: `rate${i}@example.com` }),
  });
  statuses.push(response.status);
}
results.rateLimit = {
  statuses,
  sawCreated: statuses.includes(201),
  sawLimited: statuses.includes(429),
};

await browser.close();

// Footer links to the (not yet written) legal pages trigger expected 404
// prefetches; keep them out of the pass/fail signal.
for (const entry of Object.values(results.pages)) {
  if (Array.isArray(entry.consoleErrors)) {
    entry.consoleErrors = entry.consoleErrors.filter(
      (item) => !/privacy-policy|\/terms/.test(item),
    );
  }
}

await writeFile(
  path.join(outDir, "forms-fidelity.json"),
  JSON.stringify(results, null, 2),
  "utf8",
);
console.log("wrote screenshots/forms-fidelity.json");

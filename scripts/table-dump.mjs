import { chromium } from "playwright";

const browser = await chromium.launch();

for (const slug of ["juki-jm-10", "juki-jm-20"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`http://127.0.0.1:3000/products/${slug}`, {
    waitUntil: "domcontentloaded",
  });
  await page.waitForTimeout(1200);

  const data = await page.evaluate(() => {
    const clean = (value) => value.replace(/\s+/g, " ").trim();
    const tables = Array.from(document.querySelectorAll("main table"));
    const spec = tables[0];
    const options = tables[1];
    const feeders = tables[2];

    const specRows = Array.from(spec.querySelectorAll("tbody tr")).map((tr) => {
      const label = tr.querySelector("th")?.textContent ?? "";
      const values = Array.from(tr.querySelectorAll("td")).map((td) =>
        clean(td.textContent ?? ""),
      );
      return { label: clean(label), values };
    });

    const optionRows = Array.from(options.querySelectorAll("tbody tr")).map((tr) => ({
      label: clean(tr.querySelector("th")?.textContent ?? ""),
      values: Array.from(tr.querySelectorAll("td")).map((td) =>
        clean(td.textContent ?? ""),
      ),
    }));

    const feederRows = Array.from(feeders.querySelectorAll("tbody tr")).map((tr) => ({
      label: clean(tr.querySelector("th")?.textContent ?? ""),
      values: Array.from(tr.querySelectorAll("td")).map((td) =>
        clean(td.textContent ?? ""),
      ),
    }));

    return { specRows, optionRows, feederRows };
  });

  console.log(`\n========== ${slug} ==========`);
  console.log("SPEC");
  for (const row of data.specRows) {
    console.log(`${row.label} :: ${row.values.join(" || ")}`);
  }
  console.log("OPTIONS");
  for (const row of data.optionRows) {
    console.log(`${row.label} :: ${row.values.join(" || ")}`);
  }
  console.log("FEEDERS");
  for (const row of data.feederRows) {
    console.log(`${row.label} :: ${row.values.join(" || ")}`);
  }

  await page.close();
}

await browser.close();

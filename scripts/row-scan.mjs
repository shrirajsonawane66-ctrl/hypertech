import { readFileSync } from "node:fs";
import { PNG } from "pngjs";

const file = process.argv[2] ?? "screenshots/site-home-1440.png";
const png = PNG.sync.read(readFileSync(file));
const { width, height } = png;

const rows = [];
for (let y = 0; y < height; y += 1) {
  let r = 0;
  let g = 0;
  let b = 0;
  const stepX = Math.max(1, Math.floor(width / 160));
  let n = 0;
  for (let x = 0; x < width; x += stepX) {
    const i = (y * width + x) * 4;
    r += png.data[i];
    g += png.data[i + 1];
    b += png.data[i + 2];
    n += 1;
  }
  rows.push([r / n, g / n, b / n]);
}

const hex = ([r, g, b]) =>
  "#" +
  [r, g, b]
    .map((v) =>
      Math.max(0, Math.min(255, Math.round(v)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");

console.log(file, `${width}x${height}`);
let prev = null;
for (let y = 0; y < height; y += 1) {
  const c = rows[y].map((v) => Math.round(v / 8));
  const key = c.join(",");
  if (key !== prev) {
    console.log(`y=${y} ${hex(rows[y])}`);
    prev = key;
  }
}

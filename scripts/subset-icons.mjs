import { writeFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Regenerates the self-hosted Material Symbols subset.
 *
 * Google Fonts serves a woff2 containing only the requested ligatures when
 * `icon_names` is supplied. Keep this list in sync with the icons rendered by
 * `src/components/ui/Icon.tsx` and the icon names in `src/data/*.ts`.
 */

const iconNames = [
  "add_circle",
  "architecture",
  "arrow_forward",
  "arrow_outward",
  "bolt",
  "call",
  "center_focus_strong",
  "chat",
  "check",
  "check_circle",
  "chevron_right",
  "close",
  "engineering",
  "error",
  "expand_more",
  "fact_check",
  "factory",
  "flag",
  "forum",
  "handshake",
  "history",
  "hub",
  "inventory_2",
  "lightbulb",
  "location_on",
  "mail",
  "mark_email_unread",
  "memory",
  "menu",
  "precision_manufacturing",
  "public",
  "refresh",
  "scale",
  "schedule",
  "settings_input_component",
  "straighten",
  "support_agent",
  "task_alt",
  "trending_up",
  "verified",
  "verified_user",
  "view_week",
  "visibility",
];

const family =
  "Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200";
const cssUrl = `https://fonts.googleapis.com/css2?family=${family}&icon_names=${iconNames
  .slice()
  .sort()
  .join(",")}`;

const css = await fetch(cssUrl, {
  headers: {
    // A modern UA is required to receive woff2 rather than legacy formats.
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
  },
}).then(async (response) => {
  if (!response.ok) {
    throw new Error(`Font CSS request failed: ${response.status}`);
  }
  return response.text();
});

const match = css.match(/src:\s*url\((https:\/\/[^)]+)\)\s*format\('woff2'\)/);
if (!match?.[1]) {
  console.error(css.slice(0, 600));
  throw new Error("Could not find a woff2 URL in the Google Fonts response.");
}

const fontUrl = match[1];
const buffer = Buffer.from(
  await fetch(fontUrl).then(async (response) => {
    if (!response.ok) {
      throw new Error(`Font download failed: ${response.status}`);
    }
    return response.arrayBuffer();
  }),
);

const target = join(process.cwd(), "public", "fonts", "material-symbols-outlined.woff2");
await writeFile(target, buffer);

console.log(
  JSON.stringify(
    {
      icons: iconNames.length,
      fontUrl,
      bytes: buffer.length,
      kb: Number((buffer.length / 1024).toFixed(1)),
      target,
    },
    null,
    2,
  ),
);

import { ImageResponse } from "next/og";

import { site } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";
export const ogAlt = `${site.name} — ${site.tagline}`;

/**
 * Brand share card. Uses only the approved site name, tagline and the three
 * solution category names, so no claim appears here that is not already on
 * the site.
 */
export function renderOgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#000e1f",
        padding: "72px",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div
          style={{
            width: "46px",
            height: "46px",
            borderRadius: "10px",
            border: "3px solid #cfe5ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "3px",
              background: "#2f628e",
            }}
          />
        </div>
        <div style={{ fontSize: "26px", letterSpacing: "5px", color: "#9bcbfd" }}>
          HI-TECH SMT SYSTEMS
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: "60px", lineHeight: 1.12, maxWidth: "960px" }}>
          Engineering Smarter SMT &amp; PCBA Manufacturing Solutions
        </div>
        <div
          style={{
            marginTop: "28px",
            height: "4px",
            width: "132px",
            background: "#2f628e",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "22px",
          color: "#b5c8e5",
        }}
      >
        <div>SMT Line Solutions</div>
        <div>Through-Hole Automation</div>
        <div>Component Storage</div>
      </div>
    </div>,
    { ...ogSize },
  );
}

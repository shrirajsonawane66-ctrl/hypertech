import type { Config } from "tailwindcss";

/**
 * Tailwind configuration ported verbatim from the Stitch export
 * (`reference/stitch/code.html` -> `<script id="tailwind-config">`).
 *
 * Do not rename tokens or "correct" values. The Stitch radius scale is
 * intentionally non-standard (`rounded-lg` = 0.25rem, `rounded-xl` = 0.5rem,
 * `rounded-full` = 0.75rem).
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{ts,tsx,mdx}",
    "./src/app/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000e1f",
        background: "#f7f9fc",
        "tertiary-fixed-dim": "#8bceff",
        "inverse-surface": "#2d3133",
        "surface-container-lowest": "#ffffff",
        "surface-container-highest": "#e0e3e6",
        "primary-container": "#10243a",
        "on-primary-container": "#798ca6",
        "primary-fixed": "#d2e4ff",
        "surface-tint": "#4d6078",
        "on-surface": "#191c1e",
        "surface-dim": "#d8dadd",
        "inverse-primary": "#b5c8e5",
        "on-secondary-fixed": "#001d34",
        "secondary-container": "#9bcbfd",
        "surface-container-high": "#e6e8eb",
        "tertiary-container": "#00263b",
        "on-tertiary": "#ffffff",
        tertiary: "#000f1b",
        "secondary-fixed-dim": "#9bcbfd",
        surface: "#f7f9fc",
        "on-tertiary-fixed": "#001e2f",
        "surface-bright": "#f7f9fc",
        "on-surface-variant": "#44474d",
        "on-tertiary-fixed-variant": "#004b6f",
        "on-primary-fixed-variant": "#354860",
        "surface-container": "#eceef1",
        "on-error": "#ffffff",
        "on-tertiary-container": "#2792ce",
        "error-container": "#ffdad6",
        "secondary-fixed": "#cfe5ff",
        outline: "#74777d",
        secondary: "#2f628e",
        "outline-variant": "#c4c6cd",
        "on-secondary-container": "#205681",
        "inverse-on-surface": "#eff1f4",
        "surface-variant": "#e0e3e6",
        error: "#ba1a1a",
        "on-primary-fixed": "#071c32",
        "on-secondary-fixed-variant": "#0e4a75",
        "on-secondary": "#ffffff",
        "tertiary-fixed": "#cae6ff",
        "on-primary": "#ffffff",
        "primary-fixed-dim": "#b5c8e5",
        "on-background": "#191c1e",
        "surface-container-low": "#f2f4f7",
        "on-error-container": "#93000a",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
      },
      spacing: {
        "space-md": "1rem",
        margin: "2rem",
        "space-lg": "1.5rem",
        "space-sm": "0.5rem",
        "space-xs": "0.25rem",
        "space-xl": "2.5rem",
        gutter: "1.5rem",
      },
      fontFamily: {
        "headline-md": ["var(--font-plus-jakarta-sans)"],
        "body-sm": ["var(--font-inter)"],
        "headline-lg": ["var(--font-plus-jakarta-sans)"],
        "body-lg": ["var(--font-inter)"],
        "body-md": ["var(--font-inter)"],
        "headline-xl": ["var(--font-plus-jakarta-sans)"],
        "label-md": ["var(--font-inter)"],
        "label-sm": ["var(--font-inter)"],
        "headline-sm": ["var(--font-plus-jakarta-sans)"],
      },
      fontSize: {
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "body-sm": ["13px", { lineHeight: "18px", fontWeight: "400" }],
        "headline-lg": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.01em",
            fontWeight: "600",
          },
        ],
        "body-lg": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "headline-xl": [
          "40px",
          {
            lineHeight: "48px",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
        "label-md": [
          "12px",
          {
            lineHeight: "16px",
            letterSpacing: "0.01em",
            fontWeight: "500",
          },
        ],
        "label-sm": [
          "11px",
          {
            lineHeight: "14px",
            letterSpacing: "0.02em",
            fontWeight: "500",
          },
        ],
        "headline-sm": ["18px", { lineHeight: "24px", fontWeight: "600" }],
      },
    },
  },
  plugins: [],
};

export default config;

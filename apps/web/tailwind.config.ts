import type { Config } from "tailwindcss";

const jpScale = (px: number) => `${Math.round(px * 1.12 * 100) / 100}px`;

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        indigo: "var(--indigo)",
        "indigo-deep": "var(--indigo-deep)",
        hanko: "var(--hanko)",
        error: "var(--error)",
        sand: "var(--sand)",
        success: "var(--success)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        ring: "var(--ring)",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        japanese: ["var(--font-noto-sans-jp)", "sans-serif"],
      },
      fontSize: {
        "14": ["14px", { lineHeight: "1.5", letterSpacing: "0" }],
        "16": ["16px", { lineHeight: "1.5", letterSpacing: "0" }],
        "18": ["18px", { lineHeight: "1.55", letterSpacing: "0" }],
        "24": ["24px", { lineHeight: "1.35", letterSpacing: "-0.01em" }],
        "32": ["32px", { lineHeight: "1.25", letterSpacing: "-0.02em" }],
        "48": ["48px", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "jp-14": [jpScale(14), { lineHeight: "1.55", letterSpacing: "0" }],
        "jp-16": [jpScale(16), { lineHeight: "1.55", letterSpacing: "0" }],
        "jp-18": [jpScale(18), { lineHeight: "1.6", letterSpacing: "0" }],
        "jp-24": [jpScale(24), { lineHeight: "1.4", letterSpacing: "0" }],
        "jp-32": [jpScale(32), { lineHeight: "1.3", letterSpacing: "0" }],
        "jp-48": [jpScale(48), { lineHeight: "1.2", letterSpacing: "0" }],
      },
      maxWidth: {
        reading: "850px",
      },
    },
  },
};

export default config;

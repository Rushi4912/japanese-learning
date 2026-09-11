import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const adSlotRestriction = {
  paths: [
    {
      name: "@/components/layout/AdSlot",
      message:
        "AdSlot is forbidden inside active study/quiz loops. Use tool landing or results screens only.",
    },
  ],
  patterns: [
    {
      group: ["@/components/layout/AdSlot*"],
      message:
        "AdSlot is forbidden inside active study/quiz loops. Use tool landing or results screens only.",
    },
  ],
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    files: [
      "components/study/**/*.{ts,tsx}",
      "app/**/session/**/*.{ts,tsx}",
      "app/**/*-session/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-imports": ["error", adSlotRestriction],
    },
  },
]);

export default eslintConfig;

import { defineConfig } from "tsdown";

export default defineConfig({
  entry: { "components/button": "src/components/button.tsx" },
  format: "esm",
  platform: "neutral",
  target: "es2022",
  dts: true,
  banner: "'use client';",
});

import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    "components/alert": "src/components/alert.tsx",
    "components/button": "src/components/button.tsx",
    "components/card": "src/components/card.tsx",
    "components/field": "src/components/field.tsx",
    "components/input": "src/components/input.tsx",
    "components/input-group": "src/components/input-group.tsx",
    "components/label": "src/components/label.tsx",
  },
  format: "esm",
  platform: "neutral",
  target: "es2022",
  dts: true,
  banner: "'use client';",
});

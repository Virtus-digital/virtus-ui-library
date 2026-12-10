import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  stories: ["../stories/**/*.stories.tsx"],
  addons: [
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
  ],
  framework: "@storybook/react-vite",
});

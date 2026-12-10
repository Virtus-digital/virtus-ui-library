import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonThemes, { withThemeByClassName } from "@storybook/addon-themes";
import { definePreview } from "@storybook/react-vite";
import "./preview.css";

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      options: {
        page: { name: "--background", value: "var(--background)" },
      },
    },
  },
  initialGlobals: { theme: "light", backgrounds: { value: "page" } },
  decorators: [
    withThemeByClassName({ themes: { light: "light", dark: "dark" }, defaultTheme: "light" }),
    (Story) => (
      <div className="bg-background p-6 text-foreground">
        <Story />
      </div>
    ),
  ],
});

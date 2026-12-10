import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Input } from "../src/components/input";

const meta = preview.meta({
  component: Input,
  tags: ["autodocs"],
  args: { "aria-label": "Work email", type: "email", placeholder: "you@example.com" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Work email" });
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.type(input, "jordan@example.com");
    await expect(input).toHaveValue("jordan@example.com");
  },
});

export const Focused = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("textbox", { name: "Work email" })).toHaveFocus();
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "jordan@example.com" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Work email" })).toBeDisabled();
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true, defaultValue: "jordan@" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Work email" })).toBeInvalid();
  },
});

export const File = meta.story({
  args: {
    "aria-label": "Upload profile photo",
    type: "file",
    accept: "image/*",
    placeholder: undefined,
  },
});

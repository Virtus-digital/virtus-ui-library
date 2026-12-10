import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Input } from "../src/components/input";
import { Label } from "../src/components/label";

const meta = preview.meta({ component: Label, tags: ["autodocs"] });

export const WithInput = meta.story({
  args: { htmlFor: "work-email", children: "Work email" },
  render: (args) => (
    <div className="grid max-w-sm gap-2">
      <Label {...args} />
      <Input id={args.htmlFor} type="email" autoComplete="email" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Work email"));
    await expect(canvas.getByRole("textbox", { name: "Work email" })).toHaveFocus();
  },
});

export const Disabled = meta.story({
  render: () => (
    <div data-disabled="true" className="group grid max-w-sm gap-2">
      <Label htmlFor="managed-email">Work email</Label>
      <Input id="managed-email" type="email" defaultValue="jordan@example.com" disabled />
    </div>
  ),
});

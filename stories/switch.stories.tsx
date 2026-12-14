import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Field, FieldContent, FieldDescription, FieldLabel } from "../src/components/field";
import { Switch, type SwitchProps } from "../src/components/switch";

const meta = preview.meta({
  component: Switch,
  tags: ["autodocs", "ai-generated"],
  args: { onCheckedChange: fn() },
  argTypes: {
    size: { control: "select", options: ["default", "sm"] },
  },
  render: (args: SwitchProps) => (
    <Field orientation="horizontal" data-disabled={args.disabled}>
      <Switch id="active" {...args} />
      <FieldLabel htmlFor="active">Active</FieldLabel>
    </Field>
  ),
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Active" });
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
  },
});

export const Checked = meta.story({ args: { defaultChecked: true } });

export const Small = meta.story({ args: { size: "sm", defaultChecked: true } });

export const Disabled = meta.story({
  args: { disabled: true, defaultChecked: true },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole("switch")).toBeDisabled();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
});

export const WithDescription = meta.story({
  render: (args: SwitchProps) => (
    <Field orientation="horizontal" className="max-w-md">
      <FieldContent>
        <FieldLabel htmlFor="brand-active">Show on storefront</FieldLabel>
        <FieldDescription>
          Inactive brands stay on their products but are hidden from filters.
        </FieldDescription>
      </FieldContent>
      <Switch id="brand-active" defaultChecked {...args} />
    </Field>
  ),
});

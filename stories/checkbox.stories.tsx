import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Checkbox, type CheckboxProps } from "../src/components/checkbox";
import { Field, FieldContent, FieldDescription, FieldLabel } from "../src/components/field";

const meta = preview.meta({
  component: Checkbox,
  tags: ["autodocs", "ai-generated"],
  args: { onCheckedChange: fn() },
  argTypes: {
    checked: { control: "select", options: [false, true, "indeterminate"] },
  },
  render: (args: CheckboxProps) => (
    <Field orientation="horizontal" data-disabled={args.disabled}>
      <Checkbox id="notify" {...args} />
      <FieldLabel htmlFor="notify">Email me when someone joins</FieldLabel>
    </Field>
  ),
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Email me when someone joins" });
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
  },
});

export const Checked = meta.story({ args: { defaultChecked: true } });

export const Indeterminate = meta.story({
  args: { checked: "indeterminate" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultChecked: true },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole("checkbox")).toBeDisabled();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true },
  render: (args: CheckboxProps) => (
    <Field orientation="horizontal" data-invalid>
      <Checkbox id="terms" {...args} />
      <FieldContent>
        <FieldLabel htmlFor="terms">Accept the terms</FieldLabel>
        <FieldDescription>You must accept the terms to continue.</FieldDescription>
      </FieldContent>
    </Field>
  ),
});

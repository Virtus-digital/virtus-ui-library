import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Field, FieldError, FieldLabel } from "../src/components/field";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  type NativeSelectProps,
} from "../src/components/native-select";

const meta = preview.meta({
  component: NativeSelect,
  tags: ["autodocs", "ai-generated"],
  args: { onChange: fn(), defaultValue: "ACTIVE" },
  argTypes: { size: { control: "select", options: ["default", "sm"] } },
  render: (args: NativeSelectProps) => (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="status">Account status</FieldLabel>
      <NativeSelect id="status" className="w-full" {...args}>
        <NativeSelectOption value="ACTIVE">Active</NativeSelectOption>
        <NativeSelectOption value="SUSPENDED">Suspended</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: "Account status" });
    await userEvent.selectOptions(select, "SUSPENDED");
    await expect(select).toHaveValue("SUSPENDED");
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
});

export const Small = meta.story({
  args: { size: "sm", defaultValue: "10" },
  render: (args: NativeSelectProps) => (
    <label className="flex items-center gap-2 text-sm text-muted-foreground">
      Rows per page
      <NativeSelect {...args}>
        <NativeSelectOption value="10">10</NativeSelectOption>
        <NativeSelectOption value="20">20</NativeSelectOption>
        <NativeSelectOption value="50">50</NativeSelectOption>
      </NativeSelect>
    </label>
  ),
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Account status" })).toBeDisabled();
  },
});

export const Invalid = meta.story({
  args: { defaultValue: "", "aria-invalid": true, "aria-describedby": "role-error" },
  render: (args: NativeSelectProps) => (
    <Field className="max-w-xs" data-invalid>
      <FieldLabel htmlFor="role">Role</FieldLabel>
      <NativeSelect id="role" className="w-full" {...args}>
        <NativeSelectOption value="" disabled>
          Choose a role
        </NativeSelectOption>
        <NativeSelectOption value="manager">Warehouse manager</NativeSelectOption>
      </NativeSelect>
      <FieldError id="role-error">Choose at least one role.</FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Role" })).toHaveAccessibleDescription(
      "Choose at least one role.",
    );
  },
});

export const WithGroups = meta.story({
  args: { defaultValue: "ist" },
  render: (args: NativeSelectProps) => (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="warehouse">Warehouse</FieldLabel>
      <NativeSelect id="warehouse" className="w-full" {...args}>
        <NativeSelectOptGroup label="Türkiye">
          <NativeSelectOption value="ist">Istanbul</NativeSelectOption>
          <NativeSelectOption value="izm">Izmir</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Germany">
          <NativeSelectOption value="ham">Hamburg</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </Field>
  ),
});

import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Combobox, type ComboboxOption, type ComboboxProps } from "../src/components/combobox";
import { Field, FieldDescription, FieldError, FieldLabel } from "../src/components/field";

const categories: ComboboxOption[] = [
  { value: "c1", label: "Bebek giyim" },
  { value: "c2", label: "Bebek giyim › Bebek body", keywords: ["body"] },
  { value: "c3", label: "Bebek giyim › Bebek tulumu", keywords: ["tulum"] },
  { value: "c4", label: "Bebek bakım" },
  { value: "c5", label: "Bebek bakım › Şampuan", keywords: ["sampuan"] },
  { value: "c6", label: "Bebek arabaları", disabled: true },
];

const meta = preview.meta({
  component: Combobox,
  tags: ["autodocs", "ai-generated"],
  args: {
    options: categories,
    placeholder: "Select a parent category",
    searchPlaceholder: "Search categories…",
    emptyText: "No categories found.",
    onValueChange: fn(),
  },
  argTypes: {
    options: { control: false },
  },
  render: (args: ComboboxProps) => (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="parent">Parent category</FieldLabel>
      <Combobox id="parent" {...args} />
    </Field>
  ),
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Parent category" });
    await userEvent.click(trigger);
    await userEvent.type(await screen.findByPlaceholderText("Search categories…"), "tulum");
    await expect(screen.queryByRole("option", { name: "Bebek bakım" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("option", { name: "Bebek giyim › Bebek tulumu" }));
    await expect(args.onValueChange).toHaveBeenCalledWith("c3");
    await expect(trigger).toHaveTextContent("Bebek giyim › Bebek tulumu");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
  },
});

export const WithValue = meta.story({ args: { defaultValue: "c2" } });

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "c4" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toBeDisabled();
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true, "aria-describedby": "parent-error" },
  render: (args: ComboboxProps) => (
    <Field className="max-w-xs" data-invalid>
      <FieldLabel htmlFor="parent">Parent category</FieldLabel>
      <Combobox id="parent" {...args} />
      <FieldError id="parent-error">A category can't be its own parent.</FieldError>
    </Field>
  ),
});

function ControlledBrand() {
  const [brand, setBrand] = useState<string | null>(null);
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="brand">Brand</FieldLabel>
      <Combobox
        id="brand"
        options={[
          { value: "b1", label: "Mums & Toys" },
          { value: "b2", label: "MiniNest" },
          { value: "b3", label: "Pure Care" },
          { value: "b4", label: "Luna Baby" },
        ]}
        value={brand}
        onValueChange={setBrand}
        placeholder="Select a brand"
        searchPlaceholder="Search brands…"
        emptyText="No brands found."
      />
      <FieldDescription>Selected id: {brand ?? "none"}</FieldDescription>
    </Field>
  );
}

export const Controlled = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <ControlledBrand />,
});

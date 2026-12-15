import { useState } from "react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Field, FieldDescription, FieldError, FieldLabel } from "../src/components/field";
import { Textarea, type TextareaProps } from "../src/components/textarea";

const meta = preview.meta({
  component: Textarea,
  tags: ["autodocs", "ai-generated"],
  args: { placeholder: "Short text shown on the category page" },
  render: (args: TextareaProps) => (
    <Field className="max-w-md">
      <FieldLabel htmlFor="description">Description</FieldLabel>
      <Textarea id="description" {...args} />
    </Field>
  ),
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole("textbox", { name: "Description" });
    await userEvent.type(textarea, "Soft cotton bodysuits for newborns.");
    await expect(textarea).toHaveValue("Soft cotton bodysuits for newborns.");
  },
});

export const WithValue = meta.story({
  args: {
    defaultValue:
      "Soft cotton bodysuits for babies from 0 to 24 months. Snap closures make changing easy.",
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "Managed by the storefront theme." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toBeDisabled();
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true, "aria-describedby": "description-error" },
  render: (args: TextareaProps) => (
    <Field className="max-w-md" data-invalid>
      <FieldLabel htmlFor="description">Description</FieldLabel>
      <Textarea id="description" {...args} />
      <FieldError id="description-error">Enter a description.</FieldError>
    </Field>
  ),
});

function CharacterCount() {
  const max = 160;
  const [value, setValue] = useState("");
  return (
    <Field className="max-w-md">
      <FieldLabel htmlFor="meta-description">Meta description</FieldLabel>
      <Textarea
        id="meta-description"
        maxLength={max}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-describedby="meta-description-count"
      />
      <FieldDescription id="meta-description-count">
        {value.length}/{max} characters
      </FieldDescription>
    </Field>
  );
}

export const WithCharacterCount = meta.story({
  render: () => <CharacterCount />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox"), "Baby bodysuits");
    await expect(canvas.getByText("14/160 characters")).toBeVisible();
  },
});

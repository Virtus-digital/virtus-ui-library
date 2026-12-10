import { useId } from "react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  type FieldProps,
} from "../src/components/field";
import { Input } from "../src/components/input";

const meta = preview.meta({
  component: Field,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="@container max-w-md">
        <Story />
      </div>
    ),
  ],
});

function EmailField({
  orientation,
  invalid = false,
  disabled = false,
}: Pick<FieldProps, "orientation"> & {
  invalid?: boolean;
  disabled?: boolean;
}) {
  const id = useId();
  const messageId = `${id}-message`;
  const control = (
    <>
      <Input
        id={id}
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        aria-invalid={invalid || undefined}
        aria-describedby={messageId}
        defaultValue={invalid ? "jordan@" : undefined}
        disabled={disabled}
      />
      {invalid ? (
        <FieldError id={messageId}>Enter a valid email address.</FieldError>
      ) : (
        <FieldDescription id={messageId}>Use your company email address.</FieldDescription>
      )}
    </>
  );

  return (
    <Field orientation={orientation} data-invalid={invalid} data-disabled={disabled}>
      <FieldLabel htmlFor={id}>
        Work email{" "}
        <span className="text-destructive" aria-hidden="true">
          *
        </span>
      </FieldLabel>
      {orientation === "horizontal" || orientation === "responsive" ? (
        <FieldContent>{control}</FieldContent>
      ) : (
        control
      )}
    </Field>
  );
}

export const Default = meta.story({ render: () => <EmailField /> });

export const Invalid = meta.story({
  render: () => <EmailField invalid />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Work email" });
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription("Enter a valid email address.");
  },
});

export const Disabled = meta.story({ render: () => <EmailField disabled /> });

export const Horizontal = meta.story({ render: () => <EmailField orientation="horizontal" /> });

export const Responsive = meta.story({
  render: () => (
    <FieldGroup>
      <EmailField orientation="responsive" />
    </FieldGroup>
  ),
});

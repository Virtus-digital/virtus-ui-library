import { Eye, EyeOff, Search } from "lucide-react";
import { useId, useState } from "react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Field, FieldDescription, FieldLabel } from "../src/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "../src/components/input-group";

const meta = preview.meta({
  component: InputGroup,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
});

function SearchField() {
  const id = useId();

  return (
    <Field>
      <FieldLabel htmlFor={id}>Search documentation</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          type="search"
          placeholder="Search…"
          aria-describedby={`${id}-hint`}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>
            <kbd className="rounded bg-foreground/5 px-1 text-xs">⌘F</kbd>
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription id={`${id}-hint`}>Search component names and examples.</FieldDescription>
    </Field>
  );
}

export const WithIconAndShortcut = meta.story({ render: () => <SearchField /> });

function PasswordField({
  disabled = false,
  invalid = false,
}: {
  disabled?: boolean;
  invalid?: boolean;
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <Field data-disabled={disabled} data-invalid={invalid}>
      <FieldLabel htmlFor={id}>Password</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id={id}
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          disabled={disabled}
          aria-invalid={invalid || undefined}
        />
        <InputGroupAddon align="inline-end" className="pr-1">
          <InputGroupButton
            aria-label={visible ? "Hide password" : "Show password"}
            aria-controls={id}
            disabled={disabled}
            onClick={() => setVisible((current) => !current)}
          >
            {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}

export const Password = meta.story({
  render: () => <PasswordField />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Password", { selector: "input" });
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.type(input, "test-password");
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Show password" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(input).toHaveAttribute("type", "text");
    await expect(input).toHaveValue("test-password");
    await expect(canvas.getByRole("button", { name: "Hide password" })).toHaveFocus();
    await userEvent.keyboard("[Space]");
    await expect(input).toHaveAttribute("type", "password");
  },
});

export const Disabled = meta.story({
  render: () => <PasswordField disabled />,
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Password", { selector: "input" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Show password" })).toBeDisabled();
  },
});

export const Invalid = meta.story({ render: () => <PasswordField invalid /> });

export const WithPrefixAndSuffix = meta.story({
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Workspace URL" placeholder="workspace" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.example.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
});

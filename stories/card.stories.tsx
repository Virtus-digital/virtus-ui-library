import { useId } from "react";
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "../src/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardProps,
} from "../src/components/card";
import { Field, FieldGroup, FieldLabel } from "../src/components/field";
import { Input } from "../src/components/input";

const meta = preview.meta({
  component: Card,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
});

function SignInCard(props: CardProps) {
  const id = useId();

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Admin portal</CardTitle>
        <CardDescription>Sign in to continue to your account.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-email`}>Work email</FieldLabel>
            <Input id={`${id}-email`} type="email" autoComplete="email" />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
            <Input id={`${id}-password`} type="password" autoComplete="current-password" />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button className="w-full" size="lg">
          Sign in
        </Button>
      </CardFooter>
    </Card>
  );
}

export const SignIn = meta.story({ render: (args) => <SignInCard {...args} /> });

const resend = fn();

export const Compact = meta.story({
  args: { size: "sm" },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Verification email</CardTitle>
        <CardDescription>Sent to jordan@example.com.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={resend}>
            Resend
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Resend" }));
    await expect(resend).toHaveBeenCalledTimes(1);
  },
});

import { CircleAlert, Info } from "lucide-react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Alert, AlertDescription, AlertTitle } from "../src/components/alert";

const meta = preview.meta({
  component: Alert,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  render: () => (
    <Alert role="status">
      <Info aria-hidden="true" />
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>Admin will be unavailable from 02:00 to 02:30.</AlertDescription>
    </Alert>
  ),
});

export const Destructive = meta.story({
  args: { variant: "destructive" },
  render: (args) => (
    <Alert {...args}>
      <CircleAlert aria-hidden="true" />
      <AlertTitle>The email address or password is incorrect.</AlertTitle>
    </Alert>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "The email address or password is incorrect.",
    );
  },
});

export const WithoutIcon = meta.story({
  render: () => (
    <Alert role="status">
      <AlertTitle>New sign-in location</AlertTitle>
      <AlertDescription>Check your email for a verification code.</AlertDescription>
    </Alert>
  ),
});

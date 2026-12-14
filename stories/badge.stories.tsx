import { CircleCheck } from "lucide-react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Badge } from "../src/components/badge";

const variants = ["default", "secondary", "outline", "destructive", "success", "warning"] as const;

const meta = preview.meta({
  component: Badge,
  tags: ["autodocs", "ai-generated"],
  args: { children: "Active", variant: "success" },
  argTypes: {
    variant: { control: "select", options: variants },
    asChild: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          "A small status label. `success` and `warning` use the `--success` and `--warning` theme tokens.",
      },
    },
  },
});

export const Playground = meta.story({});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
});

export const MemberStatuses = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success">Active</Badge>
      <Badge variant="outline">Suspended</Badge>
      <Badge variant="destructive">Disabled</Badge>
      <Badge variant="warning">Pending</Badge>
    </div>
  ),
});

export const WithIcon = meta.story({
  args: { variant: "secondary" },
  render: (args) => (
    <Badge {...args}>
      <CircleCheck aria-hidden="true" />
      Verified
    </Badge>
  ),
});

export const AsLink = meta.story({
  args: { variant: "outline" },
  render: (args) => (
    <Badge {...args} asChild>
      <a href="#roles">3 roles</a>
    </Badge>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "3 roles" })).toHaveAttribute(
      "data-slot",
      "badge",
    );
  },
});

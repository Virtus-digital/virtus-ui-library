import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  type AvatarProps,
} from "../src/components/avatar";

// An inline image, so the story sends no network request.
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#c7d2fe"/><circle cx="20" cy="16" r="7" fill="#4f46e5"/><rect x="8" y="26" width="24" height="14" rx="7" fill="#4f46e5"/></svg>',
)}`;

const meta = preview.meta({
  component: Avatar,
  tags: ["autodocs", "ai-generated"],
  args: { size: "default" },
  argTypes: { size: { control: "select", options: ["sm", "default", "lg"] } },
});

export const Initials = meta.story({
  render: (args: AvatarProps) => (
    <Avatar {...args}>
      <AvatarFallback>AY</AvatarFallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("AY")).toBeVisible();
  },
});

export const WithImage = meta.story({
  render: (args: AvatarProps) => (
    <Avatar {...args}>
      <AvatarImage src={portrait} alt="Jordan Lee" />
      <AvatarFallback>JL</AvatarFallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("img", { name: "Jordan Lee" })).toBeVisible();
  },
});

export const BrokenImage = meta.story({
  render: (args: AvatarProps) => (
    <Avatar {...args}>
      <AvatarImage src="data:image/png;base64,broken" alt="Mehmet Kaya" />
      <AvatarFallback>MK</AvatarFallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("MK")).toBeVisible();
  },
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-3">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>AY</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
});

export const Group = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>AY</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src={portrait} alt="Jordan Lee" />
        <AvatarFallback>JL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MK</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
});

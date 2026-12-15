import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Separator } from "../src/components/separator";

const meta = preview.meta({
  component: Separator,
  tags: ["autodocs", "ai-generated"],
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
});

export const Horizontal = meta.story({
  render: (args) => (
    <div className="max-w-sm text-sm">
      <div className="font-medium">Bebek body</div>
      <div className="text-muted-foreground">42 products · 3 subcategories</div>
      <Separator className="my-4" {...args} />
      <div className="text-muted-foreground">Last updated today</div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const separator = canvasElement.querySelector("[data-slot=separator]");
    await expect(separator).toHaveAttribute("data-orientation", "horizontal");
    await expect(separator).toHaveAttribute("role", "none");
  },
});

export const Vertical = meta.story({
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Categories</span>
      <Separator {...args} />
      <span>Brands</span>
      <Separator {...args} />
      <span>Attributes</span>
    </div>
  ),
});

export const Semantic = meta.story({
  args: { decorative: false },
  render: (args) => (
    <div className="max-w-sm text-sm">
      <div>Active brands</div>
      <Separator className="my-3" {...args} />
      <div>Inactive brands</div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("separator")).toBeInTheDocument();
  },
});

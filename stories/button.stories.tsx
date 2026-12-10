import { ArrowRight, ArrowUp, CircleArrowLeft } from "lucide-react";
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Button, type ButtonProps } from "../src/components/button";

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const textSizes = ["xs", "sm", "default", "lg"] as const;
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;
const labels = {
  default: "Save changes",
  secondary: "Duplicate",
  outline: "Cancel",
  ghost: "More options",
  destructive: "Delete item",
  link: "View details",
} satisfies Record<(typeof variants)[number], string>;

const meta = preview.meta({
  component: Button,
  tags: ["autodocs", "ai-generated"],
  args: { children: labels.default, onClick: fn() },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: [...textSizes, ...iconSizes] },
    asChild: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Import `Button` from `@virtus/ui/components/button`. Switch the Storybook theme to preview the same component with the Virtus light and dark tokens.",
      },
    },
  },
});

export const Playground = meta.story({
  render: ({ size, children, ...args }) =>
    size?.startsWith("icon") ? (
      <Button {...args} size={size} aria-label="Move up">
        <ArrowUp aria-hidden="true" />
      </Button>
    ) : (
      <Button {...args} size={size}>
        {children}
      </Button>
    ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: labels.default }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const VariantsAndSizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="space-y-6">
      {variants.map((variant) => (
        <section key={variant} aria-label={variant}>
          <h3 className="mb-2 text-sm font-medium capitalize">{variant}</h3>
          <div className="flex flex-wrap items-center gap-3">
            {textSizes.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {size}
              </Button>
            ))}
            {variant !== "link" &&
              iconSizes.map((size) => (
                <Button key={size} variant={variant} size={size} aria-label={`Move up (${size})`}>
                  <ArrowUp aria-hidden="true" />
                </Button>
              ))}
            <Button variant={variant} disabled>
              Disabled
            </Button>
            <Button variant={variant} loading>
              Loading
            </Button>
          </div>
        </section>
      ))}
    </div>
  ),
});

export const Primary = meta.story({ args: { variant: "default" } });

export const CssCheck = meta.story({
  args: { variant: "default", size: "default", children: "Submit" },
  parameters: { controls: { disable: true } },
  play: async ({ canvas, globals }) => {
    const button = canvas.getByRole("button", { name: "Submit" });
    const style = getComputedStyle(button);
    // The default Button uses the primary color from theme.css in each mode.
    await expect(style.backgroundColor).toBe(
      globals.theme === "dark" ? "rgb(229, 229, 229)" : "rgb(79, 70, 229)",
    );
    await expect(style.height).toBe("32px");
  },
});

export const Secondary = meta.story({ args: { variant: "secondary", children: labels.secondary } });
export const Outline = meta.story({ args: { variant: "outline", children: labels.outline } });
export const Ghost = meta.story({ args: { variant: "ghost", children: labels.ghost } });
export const Destructive = meta.story({
  args: { variant: "destructive", children: labels.destructive },
});
export const Link = meta.story({
  args: { variant: "link" },
  render: (args: ButtonProps) => (
    <Button {...args} asChild>
      <a href="#button-details">{labels.link}</a>
    </Button>
  ),
});

export const Disabled = meta.story({
  args: { disabled: true, children: "Unavailable" },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole("button", { name: "Unavailable" })).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const Loading = meta.story({
  args: { loading: true, children: "Saving" },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: "Saving" });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const IconsAndShortcut = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline">
        <CircleArrowLeft aria-hidden="true" /> Back
      </Button>
      <Button variant="outline">
        Learn more <ArrowRight aria-hidden="true" />
      </Button>
      <Button>
        Search <kbd>⌘K</kbd>
      </Button>
      <Button size="icon-xs" loading aria-label="Loading results" />
    </div>
  ),
});

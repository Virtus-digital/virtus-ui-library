import { ChevronRight } from "lucide-react";
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "../src/components/button";
import {
  Collapsible,
  CollapsibleContent,
  type CollapsibleProps,
  CollapsibleTrigger,
} from "../src/components/collapsible";

const meta = preview.meta({
  component: Collapsible,
  tags: ["autodocs", "ai-generated"],
  args: { onOpenChange: fn() },
  parameters: {
    docs: {
      description: {
        component:
          "Shows and hides a panel. Style the trigger yourself; `data-state` is `open` or `closed` on every part.",
      },
    },
  },
});

const children = ["Kısa kollu body", "Uzun kollu body", "Zıbın"];

function Subcategories(args: CollapsibleProps) {
  return (
    <Collapsible className="w-72 text-sm" {...args}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium">Bebek body</span>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Show subcategories"
            className="[&[data-state=open]>svg]:rotate-90"
          >
            <ChevronRight aria-hidden="true" className="transition-transform" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <ul className="mt-2 space-y-1 border-l border-input pl-4 text-muted-foreground">
          {children.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

export const Default = meta.story({
  render: (args) => <Subcategories {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Show subcategories" });
    await expect(canvas.queryByText("Zıbın")).not.toBeInTheDocument();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Zıbın")).toBeVisible();
    await expect(args.onOpenChange).toHaveBeenCalledWith(true);
  },
});

export const Open = meta.story({
  args: { defaultOpen: true },
  render: (args) => <Subcategories {...args} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Zıbın")).toBeVisible();
  },
});

type Node = { name: string; children?: Node[] };

const tree: Node[] = [
  {
    name: "Bebek giyim",
    children: [
      { name: "Bebek body", children: [{ name: "Kısa kollu body" }, { name: "Uzun kollu body" }] },
      { name: "Bebek tulumu" },
    ],
  },
  { name: "Bebek bakım", children: [{ name: "Şampuan" }] },
];

function TreeNode({ node }: { node: Node }) {
  if (!node.children?.length) {
    return <div className="py-1 pl-7">{node.name}</div>;
  }
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger className="group flex w-full items-center gap-1 rounded-md py-1 text-left outline-none hover:bg-foreground/[0.03] focus-visible:ring-3 focus-visible:ring-ring/50">
        <ChevronRight
          aria-hidden="true"
          className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-90"
        />
        <span className="ml-2">{node.name}</span>
      </CollapsibleTrigger>
      <CollapsibleContent className="ml-2.5 border-l border-input pl-2">
        {node.children.map((child) => (
          <TreeNode key={child.name} node={child} />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

export const CategoryTree = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="w-72 text-sm">
      {tree.map((node) => (
        <TreeNode key={node.name} node={node} />
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Kısa kollu body")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Bebek body" }));
    await expect(canvas.queryByText("Kısa kollu body")).not.toBeInTheDocument();
  },
});

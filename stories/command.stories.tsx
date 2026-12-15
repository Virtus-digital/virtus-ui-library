import { FolderTree, Package, Tag } from "lucide-react";
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../src/components/command";

const onSelect = fn();

const meta = preview.meta({
  component: Command,
  tags: ["autodocs", "ai-generated"],
  parameters: {
    docs: {
      description: {
        component:
          "A searchable list built on [cmdk](https://cmdk.paco.me). Typing in `CommandInput` filters the items. Arrow keys move the highlight and Enter calls the item's `onSelect`. Put `CommandEmpty` next to `CommandList`, not inside it, so the listbox only contains options.",
      },
    },
  },
  beforeEach: () => {
    onSelect.mockClear();
  },
  render: (args) => (
    <Command className="max-w-sm border border-input shadow-md" {...args}>
      <CommandInput placeholder="Search the catalog…" />
      <CommandEmpty>No results.</CommandEmpty>
      <CommandList>
        <CommandGroup heading="Categories">
          <CommandItem onSelect={onSelect}>
            <FolderTree aria-hidden="true" />
            Bebek body
          </CommandItem>
          <CommandItem onSelect={onSelect}>
            <FolderTree aria-hidden="true" />
            Bebek tulumu
          </CommandItem>
          <CommandItem onSelect={onSelect} disabled>
            <FolderTree aria-hidden="true" />
            Bebek arabaları (inactive)
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Brands">
          <CommandItem onSelect={onSelect}>
            <Tag aria-hidden="true" />
            Mums &amp; Toys
          </CommandItem>
          <CommandItem onSelect={onSelect}>
            <Tag aria-hidden="true" />
            MiniNest
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={onSelect}>
            <Package aria-hidden="true" />
            Add product
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("option", { name: "Mums & Toys" }));
    await expect(onSelect).toHaveBeenCalledWith("Mums & Toys");
  },
});

export const Filtered = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "tulum");
    await expect(canvas.getByRole("option", { name: "Bebek tulumu" })).toBeVisible();
    await expect(canvas.queryByRole("option", { name: "MiniNest" })).not.toBeInTheDocument();
  },
});

export const NoResults = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "zzz");
    await expect(canvas.getByText("No results.")).toBeVisible();
  },
});

export const KeyboardSelection = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "mini{Enter}");
    await expect(onSelect).toHaveBeenCalledWith("MiniNest");
  },
});

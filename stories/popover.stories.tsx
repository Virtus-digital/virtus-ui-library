import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "../src/components/button";
import { Checkbox } from "../src/components/checkbox";
import { Label } from "../src/components/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../src/components/popover";

const meta = preview.meta({
  component: Popover,
  tags: ["autodocs", "ai-generated"],
  parameters: {
    docs: {
      description: {
        component:
          "Shows rich content next to a trigger. Use it for filters and small forms; for a list of commands, use `DropdownMenu`.",
      },
    },
  },
});

export const Default = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Role permissions</Button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-labelledby="role-permissions-title">
        <PopoverHeader>
          <PopoverTitle id="role-permissions-title">Warehouse manager</PopoverTitle>
          <PopoverDescription>
            Can view stock, approve transfers and invite warehouse staff.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Role permissions" }));
    await expect(await screen.findByText("Warehouse manager")).toBeVisible();
  },
});

const roles = [
  { id: "admin", name: "Administrator" },
  { id: "manager", name: "Warehouse manager" },
  { id: "accountant", name: "Accountant" },
];

function RoleFilter({ onApply }: { onApply: (roleIds: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const [applied, setApplied] = useState<string[]>([]);
  const [draft, setDraft] = useState<string[]>([]);

  function apply(next: string[]) {
    setApplied(next);
    onApply(next);
    setOpen(false);
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(applied);
        setOpen(next);
      }}
    >
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-44 justify-between font-normal">
          {applied.length > 0 ? `Roles (${applied.length})` : "All roles"}
          <ChevronDown aria-hidden="true" className="opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" aria-label="Filter by role" className="w-60 p-1">
        <p className="px-2 py-1.5 font-medium">Role</p>
        {roles.map((role) => (
          <Label
            key={role.id}
            className="rounded-md px-2 py-1.5 font-normal hover:bg-accent hover:text-accent-foreground"
          >
            <Checkbox
              checked={draft.includes(role.id)}
              onCheckedChange={(checked) =>
                setDraft(
                  checked === true ? [...draft, role.id] : draft.filter((id) => id !== role.id),
                )
              }
            />
            {role.name}
          </Label>
        ))}
        <div className="flex justify-between gap-2 p-1.5">
          <Button variant="outline" size="sm" onClick={() => apply([])}>
            Clear
          </Button>
          <Button size="sm" onClick={() => apply(draft)}>
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

const onApply = fn();

export const CheckboxFilter = meta.story({
  render: () => <RoleFilter onApply={onApply} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "All roles" }));
    await userEvent.click(await screen.findByRole("checkbox", { name: "Accountant" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Administrator" }));
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));

    await expect(onApply).toHaveBeenCalledWith(["accountant", "admin"]);
    await waitFor(() => expect(screen.queryByText("Role")).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Roles (2)" })).toBeInTheDocument();
  },
});

import { ChevronDown, Mail, ShieldCheck, UserCheck, UserX } from "lucide-react";
import { useState } from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "../src/components/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../src/components/dropdown-menu";

const meta = preview.meta({
  component: DropdownMenu,
  tags: ["autodocs", "ai-generated"],
  parameters: {
    docs: {
      description: {
        component:
          "A menu of actions or options, opened from a button. It supports keyboard navigation, checkbox and radio items, and submenus.",
      },
    },
  },
});

const onActivate = fn();

export const BulkActions = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-48 justify-between font-normal">
          Bulk actions (3)
          <ChevronDown aria-hidden="true" className="opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuItem>
          <ShieldCheck aria-hidden="true" />
          Change role
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={onActivate}>
          <UserCheck aria-hidden="true" />
          Activate
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <Mail aria-hidden="true" />
          Resend invitation
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <UserX aria-hidden="true" />
          Suspend
          <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Bulk actions (3)" }));
    await expect(await screen.findByRole("menuitem", { name: "Resend invitation" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(screen.getByRole("menuitem", { name: "Activate" }));
    await expect(onActivate).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  },
});

function ColumnsMenu() {
  const [columns, setColumns] = useState({ role: true, status: true, lastLogin: false });
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Columns</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuLabel>Show columns</DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={columns.role}
          onCheckedChange={(role) => setColumns({ ...columns, role })}
        >
          Role
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={columns.status}
          onCheckedChange={(status) => setColumns({ ...columns, status })}
        >
          Status
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={columns.lastLogin}
          onCheckedChange={(lastLogin) => setColumns({ ...columns, lastLogin })}
        >
          Last login
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const CheckboxItems = meta.story({
  render: () => <ColumnsMenu />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Columns" });
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("menuitemcheckbox", { name: "Last login" }));
    await userEvent.click(trigger);
    await expect(
      await screen.findByRole("menuitemcheckbox", { name: "Last login" }),
    ).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
});

function StatusMenu() {
  const [status, setStatus] = useState("all");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Status: {status}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-44">
        <DropdownMenuRadioGroup value={status} onValueChange={setStatus}>
          <DropdownMenuRadioItem value="all">All statuses</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="active">Active</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="suspended">Suspended</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const RadioItems = meta.story({
  render: () => <StatusMenu />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Status: all" }));
    await userEvent.click(await screen.findByRole("menuitemradio", { name: "Suspended" }));
    await expect(canvas.getByRole("button", { name: "Status: suspended" })).toBeInTheDocument();
  },
});

export const Submenu = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Member actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Change role</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Administrator</DropdownMenuItem>
            <DropdownMenuItem>Warehouse manager</DropdownMenuItem>
            <DropdownMenuItem>Accountant</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
});

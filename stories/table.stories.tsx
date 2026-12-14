import { Users } from "lucide-react";
import { useState } from "react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Avatar, AvatarFallback } from "../src/components/avatar";
import { Badge } from "../src/components/badge";
import { Button } from "../src/components/button";
import { Checkbox } from "../src/components/checkbox";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "../src/components/empty";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../src/components/table";

const meta = preview.meta({
  component: Table,
  tags: ["autodocs", "ai-generated"],
  parameters: {
    docs: {
      description: {
        component:
          "Styled table parts. `Table` scrolls sideways when it is too wide. Mark a selected row with `data-state=\"selected\"`.",
      },
    },
  },
});

const members = [
  { id: "1", name: "Ayşe Yılmaz", email: "ayse@acme.com", role: "Administrator", status: "Active" },
  { id: "2", name: "Jordan Lee", email: "jordan@acme.com", role: "Warehouse manager", status: "Active" },
  { id: "3", name: "Mehmet Kaya", email: "mehmet@acme.com", role: "Accountant", status: "Suspended" },
] as const;

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

function MemberCell({ name, email }: { name: string; email: string }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>{initials(name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <div className="truncate font-medium">{name}</div>
        <div className="truncate text-muted-foreground">{email}</div>
      </div>
    </div>
  );
}

export const Default = meta.story({
  render: () => (
    <Table>
      <TableCaption>Members of Acme Logistics</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => (
          <TableRow key={member.id}>
            <TableCell>
              <MemberCell name={member.name} email={member.email} />
            </TableCell>
            <TableCell>{member.role}</TableCell>
            <TableCell>
              <Badge variant={member.status === "Active" ? "success" : "outline"}>
                {member.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <Button variant="secondary" size="xs">
                Edit
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table", { name: "Members of Acme Logistics" })).toBeVisible();
    await expect(canvas.getAllByRole("row")).toHaveLength(members.length + 1);
  },
});

function SelectableTable() {
  const [selected, setSelected] = useState<string[]>([]);
  const all = selected.length === members.length;
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              aria-label="Select all"
              checked={all ? true : selected.length > 0 ? "indeterminate" : false}
              onCheckedChange={(checked) =>
                setSelected(checked === true ? members.map((member) => member.id) : [])
              }
            />
          </TableHead>
          <TableHead>User</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => {
          const checked = selected.includes(member.id);
          return (
            <TableRow key={member.id} data-state={checked ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${member.name}`}
                  checked={checked}
                  onCheckedChange={(next) =>
                    setSelected(
                      next === true
                        ? [...selected, member.id]
                        : selected.filter((id) => id !== member.id),
                    )
                  }
                />
              </TableCell>
              <TableCell>
                <MemberCell name={member.name} email={member.email} />
              </TableCell>
              <TableCell>{member.role}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

export const Selectable = meta.story({
  render: () => <SelectableTable />,
  play: async ({ canvas, userEvent }) => {
    const selectAll = canvas.getByRole("checkbox", { name: "Select all" });

    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Jordan Lee" }));
    await expect(selectAll).toHaveAttribute("aria-checked", "mixed");
    await expect(canvas.getByRole("row", { name: /Jordan Lee/ })).toHaveAttribute(
      "data-state",
      "selected",
    );

    await userEvent.click(selectAll);
    await expect(selectAll).toBeChecked();
    await userEvent.click(selectAll);
    await expect(canvas.getByRole("checkbox", { name: "Select Ayşe Yılmaz" })).not.toBeChecked();
  },
});

export const EmptyState = meta.story({
  name: "Empty",
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className="hover:bg-transparent">
          <TableCell colSpan={3}>
            <Empty className="p-6 md:p-6">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Users aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>No matching members</EmptyTitle>
                <EmptyDescription>Change the search or clear the filters.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
});

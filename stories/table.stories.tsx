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
  type TableSortDirection,
  TableSortHead,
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

const products = [
  { sku: "BDY-1001-KR-03", name: "Pamuklu kısa kollu body", price: 449.9, stock: 12 },
  { sku: "EMZ-1304-PM-06", name: "Silikon bebek emziği", price: 179.9, stock: 0 },
  { sku: "PST-1708-YS", name: "Kompakt bebek arabası", price: 5990, stock: 3 },
] as const;

type SortKey = "name" | "price" | "stock";

function SortableTable() {
  const [sort, setSort] = useState<{ key: SortKey; direction: TableSortDirection }>({
    key: "name",
    direction: "ascending",
  });
  const directionOf = (key: SortKey) => (sort.key === key ? sort.direction : "none");
  const toggle = (key: SortKey) =>
    setSort({
      key,
      direction: directionOf(key) === "ascending" ? "descending" : "ascending",
    });
  const rows = [...products].sort((a, b) => {
    const order = a[sort.key] < b[sort.key] ? -1 : a[sort.key] > b[sort.key] ? 1 : 0;
    return sort.direction === "descending" ? -order : order;
  });
  const price = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2 });

  return (
    <Table>
      <TableCaption>Products</TableCaption>
      <TableHeader>
        <TableRow>
          <TableSortHead sortDirection={directionOf("name")} onSort={() => toggle("name")}>
            Product
          </TableSortHead>
          <TableSortHead
            className="text-right"
            sortDirection={directionOf("price")}
            onSort={() => toggle("price")}
          >
            Price (₺)
          </TableSortHead>
          <TableSortHead
            className="text-right"
            sortDirection={directionOf("stock")}
            onSort={() => toggle("stock")}
          >
            Stock
          </TableSortHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((product) => (
          <TableRow key={product.sku}>
            <TableCell>
              <div className="font-medium">{product.name}</div>
              <div className="text-muted-foreground">{product.sku}</div>
            </TableCell>
            <TableCell className="text-right tabular-nums">{price.format(product.price)}</TableCell>
            <TableCell className="text-right tabular-nums">{product.stock}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export const Sortable = meta.story({
  render: () => <SortableTable />,
  play: async ({ canvas, userEvent }) => {
    const productHeader = canvas.getByRole("columnheader", { name: "Product" });
    const priceHeader = canvas.getByRole("columnheader", { name: "Price (₺)" });
    await expect(productHeader).toHaveAttribute("aria-sort", "ascending");
    await expect(priceHeader).toHaveAttribute("aria-sort", "none");

    await userEvent.click(canvas.getByRole("button", { name: "Price (₺)" }));
    await expect(priceHeader).toHaveAttribute("aria-sort", "ascending");
    await expect(productHeader).toHaveAttribute("aria-sort", "none");
    await expect(canvas.getAllByRole("row")[1]).toHaveTextContent("Silikon bebek emziği");

    await userEvent.click(canvas.getByRole("button", { name: "Price (₺)" }));
    await expect(priceHeader).toHaveAttribute("aria-sort", "descending");
    await expect(canvas.getAllByRole("row")[1]).toHaveTextContent("Kompakt bebek arabası");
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

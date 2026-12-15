import { History, ShieldCheck, Users } from "lucide-react";
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsListProps } from "../src/components/tabs";

const meta = preview.meta({
  component: Tabs,
  tags: ["autodocs", "ai-generated"],
  args: { defaultValue: "users", onValueChange: fn() },
});

function UserTabs({ variant, disabledHistory }: Pick<TabsListProps, "variant"> & { disabledHistory?: boolean }) {
  return (
    <>
      <TabsList variant={variant} aria-label="User management">
        <TabsTrigger value="users">
          <Users aria-hidden="true" />
          Users
        </TabsTrigger>
        <TabsTrigger value="roles">
          <ShieldCheck aria-hidden="true" />
          Roles
        </TabsTrigger>
        <TabsTrigger value="history" disabled={disabledHistory}>
          <History aria-hidden="true" />
          History
        </TabsTrigger>
      </TabsList>
      <TabsContent value="users" className="py-4 text-sm">
        12 members in Acme Logistics.
      </TabsContent>
      <TabsContent value="roles" className="py-4 text-sm">
        4 roles, 2 of them built in.
      </TabsContent>
      <TabsContent value="history" className="py-4 text-sm">
        No changes this week.
      </TabsContent>
    </>
  );
}

export const Default = meta.story({
  render: (args) => (
    <Tabs {...args}>
      <UserTabs />
    </Tabs>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Roles" }));
    await expect(canvas.getByRole("tab", { name: "Roles" })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Roles" })).toHaveTextContent(
      "4 roles, 2 of them built in.",
    );
    await expect(args.onValueChange).toHaveBeenCalledWith("roles");
  },
});

export const Line = meta.story({
  render: (args) => (
    <Tabs {...args}>
      <UserTabs variant="line" />
    </Tabs>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("tablist")).toHaveAttribute("data-variant", "line");
    canvas.getByRole("tab", { name: "Users" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Roles" })).toHaveFocus();
  },
});

export const Vertical = meta.story({
  args: { orientation: "vertical" },
  render: (args) => (
    <Tabs {...args} className="gap-6">
      <UserTabs variant="line" />
    </Tabs>
  ),
});

export const DisabledTab = meta.story({
  render: (args) => (
    <Tabs {...args}>
      <UserTabs variant="line" disabledHistory />
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("tab", { name: "History" })).toBeDisabled();
  },
});

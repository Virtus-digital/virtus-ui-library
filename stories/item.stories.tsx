import { Mail, ShieldCheck } from "lucide-react";
import { Fragment } from "react";
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import { Avatar, AvatarFallback } from "../src/components/avatar";
import { Badge } from "../src/components/badge";
import { Button } from "../src/components/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  type ItemProps,
} from "../src/components/item";

const meta = preview.meta({
  component: Item,
  tags: ["autodocs", "ai-generated"],
  args: { variant: "outline", size: "default" },
  argTypes: {
    variant: { control: "select", options: ["default", "outline", "muted"] },
    size: { control: "select", options: ["default", "sm"] },
    asChild: { control: false },
  },
});

export const Default = meta.story({
  render: (args: ItemProps) => (
    <Item {...args} className="max-w-lg">
      <ItemMedia variant="icon">
        <ShieldCheck aria-hidden="true" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Two-step verification</ItemTitle>
        <ItemDescription>Ask for a code from an authenticator app at sign-in.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Turn on
        </Button>
      </ItemActions>
    </Item>
  ),
});

export const Muted = meta.story({
  args: { variant: "muted", size: "sm" },
  render: (args: ItemProps) => (
    <Item {...args} className="max-w-lg">
      <ItemMedia>
        <Mail aria-hidden="true" className="size-4" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Invitation emails are sent in Turkish</ItemTitle>
      </ItemContent>
    </Item>
  ),
});

const invitations = [
  { id: "1", name: "Zeynep Arslan", email: "zeynep@acme.com", role: "Accountant", expires: "in 6 days" },
  { id: "2", name: "Sam Rivera", email: "sam@acme.com", role: "Warehouse manager", expires: "in 2 days" },
];

const onResend = fn();

export const PendingInvitations = meta.story({
  render: () => (
    <section aria-labelledby="pending" className="max-w-2xl rounded-xl border border-input">
      <h2 id="pending" className="border-b border-input px-4 py-3 text-sm font-semibold">
        Pending invitations (2)
      </h2>
      <ItemGroup>
        {invitations.map((invitation, index) => (
          <Fragment key={invitation.id}>
            {index > 0 && <ItemSeparator />}
            <Item role="listitem" size="sm">
              <ItemMedia>
                <Avatar>
                  <AvatarFallback>
                    {invitation.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{invitation.name}</ItemTitle>
                <ItemDescription>
                  {invitation.email} · {invitation.role}
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge variant="warning">Pending</Badge>
                <span className="text-sm text-muted-foreground">Expires {invitation.expires}</span>
                <Button variant="outline" size="xs" onClick={onResend}>
                  Resend
                </Button>
                <Button variant="ghost" size="xs" className="text-destructive">
                  Revoke
                </Button>
              </ItemActions>
            </Item>
          </Fragment>
        ))}
      </ItemGroup>
    </section>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(invitations.length);
    await userEvent.click(canvas.getAllByRole("button", { name: "Resend" })[0]!);
    await expect(onResend).toHaveBeenCalledTimes(1);
  },
});

export const AsLink = meta.story({
  render: (args: ItemProps) => (
    <Item {...args} className="max-w-lg" asChild>
      <a href="#roles">
        <ItemContent>
          <ItemTitle>Roles and permissions</ItemTitle>
          <ItemDescription>Decide what each role can see and change.</ItemDescription>
        </ItemContent>
      </a>
    </Item>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Roles and permissions/ })).toHaveAttribute(
      "data-slot",
      "item",
    );
  },
});

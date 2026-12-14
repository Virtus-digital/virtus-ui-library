import { Clock, Plus, Users } from "lucide-react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "../src/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../src/components/empty";

const meta = preview.meta({
  component: Empty,
  tags: ["autodocs", "ai-generated"],
});

export const Default = meta.story({
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Users aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No members yet</EmptyTitle>
        <EmptyDescription>Invite people to give them access to Acme Logistics.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <Plus aria-hidden="true" />
          Invite member
        </Button>
      </EmptyContent>
    </Empty>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No members yet")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Invite member" })).toBeEnabled();
  },
});

export const Outlined = meta.story({
  render: () => (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Clock aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>Coming soon</EmptyTitle>
        <EmptyDescription>
          Role management is on its way. <a href="#roadmap">See the roadmap</a>.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
});

export const TextOnly = meta.story({
  render: () => (
    <Empty className="p-6 md:p-6">
      <EmptyDescription>No members match the filters.</EmptyDescription>
    </Empty>
  ),
});

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Button } from "../src/components/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../src/components/dialog";
import { Field, FieldGroup, FieldLabel } from "../src/components/field";
import { Input } from "../src/components/input";

const meta = preview.meta({
  component: Dialog,
  tags: ["autodocs", "ai-generated"],
  parameters: {
    docs: {
      description: {
        component:
          "A modal dialog built on Radix Dialog. It traps focus, closes on Escape and on an outside click, and returns focus to the trigger. Pass a translated `closeLabel` to `DialogContent`.",
      },
    },
  },
});

export const Default = meta.story({
  args: { onOpenChange: fn() },
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">Edit member</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit member</DialogTitle>
          <DialogDescription>Change Jordan Lee's role in Acme Logistics.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit member" }));
    const dialog = await screen.findByRole("dialog", { name: "Edit member" });
    await expect(dialog).toHaveAccessibleDescription("Change Jordan Lee's role in Acme Logistics.");
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);

    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  },
});

export const WithForm = meta.story({
  render: () => (
    <Dialog defaultOpen>
      <DialogContent closeLabel="Kapat">
        <DialogHeader>
          <DialogTitle>Invite member</DialogTitle>
          <DialogDescription>They get an email invitation to Acme Logistics.</DialogDescription>
        </DialogHeader>
        <form id="invite-form" onSubmit={(event) => event.preventDefault()}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="invite-name">Name</FieldLabel>
              <Input id="invite-name" placeholder="Jordan Lee" />
            </Field>
            <Field>
              <FieldLabel htmlFor="invite-email">Email</FieldLabel>
              <Input id="invite-email" type="email" placeholder="jordan@acme.com" />
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit" form="invite-form">
            Send invitation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Invite member" });
    await expect(dialog).toBeVisible();
    await expect(screen.getByRole("button", { name: "Kapat" })).toBeInTheDocument();
    await expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
  },
});

export const WithoutCloseButton = meta.story({
  render: () => (
    <Dialog defaultOpen>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Session expired</DialogTitle>
          <DialogDescription>Sign in again to keep working.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>Sign in</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    await screen.findByRole("dialog", { name: "Session expired" });
    await expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
  },
});

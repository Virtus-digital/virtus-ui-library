import { TriangleAlert } from "lucide-react";
import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../src/components/alert-dialog";
import { Button } from "../src/components/button";

const meta = preview.meta({
  component: AlertDialog,
  tags: ["autodocs", "ai-generated"],
  parameters: {
    docs: {
      description: {
        component:
          "Asks the user to confirm an action that is hard to undo. Unlike `Dialog`, it does not close on an outside click.",
      },
    },
  },
});

function SuspendDialog({
  onConfirm,
  size,
  loading,
  defaultOpen,
}: {
  onConfirm?: () => void;
  size?: "default" | "sm";
  loading?: boolean;
  defaultOpen?: boolean;
}) {
  return (
    <AlertDialog defaultOpen={defaultOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Suspend 3 members</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          {size === "sm" && (
            <AlertDialogMedia className="text-destructive">
              <TriangleAlert aria-hidden="true" />
            </AlertDialogMedia>
          )}
          <AlertDialogTitle>Suspend members?</AlertDialogTitle>
          <AlertDialogDescription>
            3 members lose access to Acme Logistics until you activate them again.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" loading={loading} onClick={onConfirm}>
            Suspend
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

const onSuspend = fn();

export const Default = meta.story({
  render: () => <SuspendDialog onConfirm={onSuspend} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Suspend 3 members" });

    await userEvent.click(trigger);
    await screen.findByRole("alertdialog", { name: "Suspend members?" });
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
    await expect(onSuspend).not.toHaveBeenCalled();

    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("button", { name: "Suspend" }));
    await expect(onSuspend).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  },
});

export const Small = meta.story({
  render: () => <SuspendDialog size="sm" defaultOpen />,
  play: async () => {
    await expect(await screen.findByRole("alertdialog")).toHaveAttribute("data-size", "sm");
  },
});

export const Loading = meta.story({
  render: () => <SuspendDialog loading defaultOpen />,
  play: async () => {
    const action = await screen.findByRole("button", { name: "Suspend" });
    await expect(action).toHaveAttribute("aria-busy", "true");
    await expect(action).toHaveAttribute("aria-disabled", "true");
  },
});

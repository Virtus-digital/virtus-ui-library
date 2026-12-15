import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";
import { Button, type ButtonProps } from "./button";

export type AlertDialogProps = ComponentPropsWithRef<typeof AlertDialogPrimitive.Root>;

export function AlertDialog(props: AlertDialogProps): ReactElement {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

export function AlertDialogTrigger(
  props: ComponentPropsWithRef<typeof AlertDialogPrimitive.Trigger>,
): ReactElement {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

export function AlertDialogPortal(
  props: ComponentPropsWithRef<typeof AlertDialogPrimitive.Portal>,
): ReactElement {
  return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />;
}

export function AlertDialogOverlay({
  className,
  ...props
}: ComponentPropsWithRef<typeof AlertDialogPrimitive.Overlay>): ReactElement {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={twMerge("fixed inset-0 z-50 bg-black/40", className)}
      {...props}
    />
  );
}

export type AlertDialogContentProps = ComponentPropsWithRef<
  typeof AlertDialogPrimitive.Content
> & {
  size?: "default" | "sm";
};

export function AlertDialogContent({
  className,
  size = "default",
  ...props
}: AlertDialogContentProps): ReactElement {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        data-size={size}
        className={twMerge(
          "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-input bg-card p-6 text-card-foreground shadow-xl outline-none data-[size=default]:sm:max-w-md data-[size=sm]:max-w-xs",
          className,
        )}
        {...props}
      />
    </AlertDialogPortal>
  );
}

export function AlertDialogHeader({
  className,
  ...props
}: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="alert-dialog-header"
      className={twMerge(
        "grid place-items-center gap-1.5 text-center sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left",
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogFooter({
  className,
  ...props
}: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={twMerge(
        "flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogMedia({
  className,
  ...props
}: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="alert-dialog-media"
      className={twMerge(
        "mb-2 inline-flex size-12 items-center justify-center rounded-lg bg-foreground/5 [&_svg:not([class*=size-])]:size-6",
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogTitle({
  className,
  ...props
}: ComponentPropsWithRef<typeof AlertDialogPrimitive.Title>): ReactElement {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={twMerge("text-base leading-snug font-semibold", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({
  className,
  ...props
}: ComponentPropsWithRef<typeof AlertDialogPrimitive.Description>): ReactElement {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={twMerge("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type AlertDialogButtonProps = Pick<ButtonProps, "variant" | "size" | "loading">;

export type AlertDialogActionProps = ComponentPropsWithRef<typeof AlertDialogPrimitive.Action> &
  AlertDialogButtonProps;

/** Confirms and closes the dialog. Call `event.preventDefault()` in `onClick` to keep it open, for example while a request runs. */
export function AlertDialogAction({
  variant = "default",
  size = "default",
  loading,
  ...props
}: AlertDialogActionProps): ReactElement {
  return (
    <Button variant={variant} size={size} loading={loading} asChild>
      <AlertDialogPrimitive.Action data-slot="alert-dialog-action" {...props} />
    </Button>
  );
}

export type AlertDialogCancelProps = ComponentPropsWithRef<typeof AlertDialogPrimitive.Cancel> &
  AlertDialogButtonProps;

export function AlertDialogCancel({
  variant = "outline",
  size = "default",
  loading,
  ...props
}: AlertDialogCancelProps): ReactElement {
  return (
    <Button variant={variant} size={size} loading={loading} asChild>
      <AlertDialogPrimitive.Cancel data-slot="alert-dialog-cancel" {...props} />
    </Button>
  );
}

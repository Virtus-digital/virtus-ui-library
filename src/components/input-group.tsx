import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";
import { Button, type ButtonProps } from "./button";
import { Input, type InputProps } from "./input";

export type InputGroupProps = ComponentPropsWithRef<"div">;

export function InputGroup({ className, ...props }: InputGroupProps): ReactElement {
  return (
    <div
      data-slot="input-group"
      className={twMerge(
        "relative flex min-h-8 w-full min-w-0 items-center rounded-md border border-input bg-transparent transition-[color,background-color,box-shadow,border-color]",
        "has-[[data-align=block-start]]:flex-col has-[[data-align=block-end]]:flex-col",
        "has-[[data-align=inline-start]]:[&>[data-slot=input-group-control]]:pl-1.5 has-[[data-align=inline-end]]:[&>[data-slot=input-group-control]]:pr-1.5",
        "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50",
        "has-[[data-slot=input-group-control]:disabled]:bg-foreground/5 has-[[data-slot=input-group-control]:disabled]:opacity-50",
        "has-[[data-slot=input-group-control][aria-invalid=true]]:border-destructive has-[[data-slot=input-group-control][aria-invalid=true]]:ring-2 has-[[data-slot=input-group-control][aria-invalid=true]]:ring-destructive/20",
        "has-[[data-slot=input-group-control][aria-invalid=true]:focus-visible]:border-destructive has-[[data-slot=input-group-control][aria-invalid=true]:focus-visible]:ring-destructive/30",
        className,
      )}
      {...props}
    />
  );
}

const addonAlignment = {
  "inline-start": "-order-1 pl-2.5 pr-0.5",
  "inline-end": "order-1 pr-2.5 pl-0.5",
  "block-start": "-order-1 w-full px-2.5 pt-2",
  "block-end": "order-1 w-full px-2.5 pb-2",
} as const;

export type InputGroupAddonProps = ComponentPropsWithRef<"div"> & {
  align?: keyof typeof addonAlignment;
};

export function InputGroupAddon({
  align = "inline-start",
  className,
  ...props
}: InputGroupAddonProps): ReactElement {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={twMerge(
        "flex shrink-0 items-center gap-2 text-sm text-muted-foreground [&>svg]:size-4",
        addonAlignment[align],
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupInput({ className, ...props }: InputProps): ReactElement {
  return (
    <Input
      {...props}
      data-slot="input-group-control"
      className={twMerge(
        "h-[30px] flex-1 rounded-none border-0 focus-visible:ring-0 disabled:bg-transparent disabled:opacity-100 aria-invalid:ring-0",
        className,
      )}
    />
  );
}

export function InputGroupButton({
  className,
  size = "icon-xs",
  variant = "ghost",
  ...props
}: ButtonProps): ReactElement {
  return (
    <Button
      data-slot="input-group-button"
      size={size}
      variant={variant}
      className={twMerge("text-muted-foreground", className)}
      {...props}
    />
  );
}

export function InputGroupText({
  className,
  ...props
}: ComponentPropsWithRef<"span">): ReactElement {
  return (
    <span
      data-slot="input-group-text"
      className={twMerge("inline-flex items-center gap-2 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

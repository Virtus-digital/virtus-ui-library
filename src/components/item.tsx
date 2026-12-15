import { Slot } from "@radix-ui/react-slot";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

/** A list of items. Give each `Item` `role="listitem"`. */
export function ItemGroup({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={twMerge("group/item-group flex flex-col", className)}
      {...props}
    />
  );
}

/** A decorative rule between items. It is hidden from assistive technology. */
export function ItemSeparator({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      aria-hidden="true"
      data-slot="item-separator"
      className={twMerge("h-px w-full shrink-0 bg-input", className)}
      {...props}
    />
  );
}

const itemVariants = {
  default: "bg-transparent",
  outline: "border-input",
  muted: "bg-foreground/[0.03]",
} as const;

const itemSizes = {
  default: "gap-4 p-4",
  sm: "gap-2.5 px-4 py-3",
} as const;

export type ItemProps = ComponentPropsWithRef<"div"> & {
  variant?: keyof typeof itemVariants;
  size?: keyof typeof itemSizes;
  asChild?: boolean;
};

export function Item({
  asChild = false,
  className,
  size = "default",
  variant = "default",
  ...props
}: ItemProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={twMerge(
        "group/item flex flex-wrap items-center rounded-lg border border-transparent text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 [a]:hover:bg-accent/50",
        itemVariants[variant],
        itemSizes[size],
        className,
      )}
      {...props}
    />
  );
}

const itemMediaVariants = {
  default: "bg-transparent",
  icon: "size-8 rounded-md border border-input bg-foreground/5 [&_svg:not([class*=size-])]:size-4",
  image: "size-10 overflow-hidden rounded-md [&_img]:size-full [&_img]:object-cover",
} as const;

export type ItemMediaProps = ComponentPropsWithRef<"div"> & {
  variant?: keyof typeof itemMediaVariants;
};

export function ItemMedia({
  className,
  variant = "default",
  ...props
}: ItemMediaProps): ReactElement {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={twMerge(
        "flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none",
        itemMediaVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function ItemContent({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="item-content"
      className={twMerge(
        "flex min-w-0 flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none",
        className,
      )}
      {...props}
    />
  );
}

export function ItemTitle({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="item-title"
      className={twMerge("flex w-fit items-center gap-2 text-sm leading-snug font-medium", className)}
      {...props}
    />
  );
}

export function ItemDescription({ className, ...props }: ComponentPropsWithRef<"p">): ReactElement {
  return (
    <p
      data-slot="item-description"
      className={twMerge(
        "line-clamp-2 text-sm leading-normal font-normal text-muted-foreground [&>a]:text-link [&>a]:underline [&>a]:underline-offset-2",
        className,
      )}
      {...props}
    />
  );
}

export function ItemActions({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="item-actions"
      className={twMerge("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

export function ItemHeader({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="item-header"
      className={twMerge("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export function ItemFooter({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="item-footer"
      className={twMerge("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

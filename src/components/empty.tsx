import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

/** An empty state. Add `border` for a dashed outline. */
export function Empty({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="empty"
      className={twMerge(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-xl border-dashed border-input p-6 text-center text-balance md:p-12",
        className,
      )}
      {...props}
    />
  );
}

export function EmptyHeader({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="empty-header"
      className={twMerge("flex max-w-sm flex-col items-center gap-2 text-center", className)}
      {...props}
    />
  );
}

const emptyMediaVariants = {
  default: "bg-transparent",
  icon: "size-10 rounded-lg bg-foreground/5 text-foreground [&_svg:not([class*=size-])]:size-5",
} as const;

export type EmptyMediaProps = ComponentPropsWithRef<"div"> & {
  variant?: keyof typeof emptyMediaVariants;
};

export function EmptyMedia({
  className,
  variant = "default",
  ...props
}: EmptyMediaProps): ReactElement {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant}
      className={twMerge(
        "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
        emptyMediaVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function EmptyTitle({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="empty-title"
      className={twMerge("text-base font-medium tracking-tight", className)}
      {...props}
    />
  );
}

export function EmptyDescription({
  className,
  ...props
}: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="empty-description"
      className={twMerge(
        "text-sm/relaxed text-muted-foreground [&>a]:text-link [&>a]:underline [&>a]:underline-offset-2",
        className,
      )}
      {...props}
    />
  );
}

export function EmptyContent({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="empty-content"
      className={twMerge(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance",
        className,
      )}
      {...props}
    />
  );
}

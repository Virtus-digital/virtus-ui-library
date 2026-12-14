import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

type BadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "destructive"
  | "success"
  | "warning";
type BadgeVariantProps = { variant?: BadgeVariant | null };

export const badgeVariants: (props?: BadgeVariantProps) => string = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,background-color,box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-input text-muted-foreground",
        destructive: "border-destructive/25 bg-button-destructive text-destructive",
        success: "border-success/25 bg-success/10 text-success",
        warning: "border-warning/25 bg-warning/10 text-warning",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type BadgeProps = ComponentPropsWithRef<"span"> &
  BadgeVariantProps & {
    asChild?: boolean;
  };

export function Badge({
  asChild = false,
  className,
  variant = "default",
  ...props
}: BadgeProps): ReactElement {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={twMerge(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

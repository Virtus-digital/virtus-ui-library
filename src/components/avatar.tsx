import * as AvatarPrimitive from "@radix-ui/react-avatar";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

export type AvatarProps = ComponentPropsWithRef<typeof AvatarPrimitive.Root> & {
  size?: "sm" | "default" | "lg";
};

export function Avatar({ className, size = "default", ...props }: AvatarProps): ReactElement {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={twMerge(
        "group/avatar relative flex size-8 shrink-0 overflow-hidden rounded-full select-none data-[size=lg]:size-10 data-[size=sm]:size-6",
        className,
      )}
      {...props}
    />
  );
}

export function AvatarImage({
  className,
  ...props
}: ComponentPropsWithRef<typeof AvatarPrimitive.Image>): ReactElement {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={twMerge("aspect-square size-full object-cover", className)}
      {...props}
    />
  );
}

/** Shown while the image loads or when it fails, usually the person's initials. */
export function AvatarFallback({
  className,
  ...props
}: ComponentPropsWithRef<typeof AvatarPrimitive.Fallback>): ReactElement {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={twMerge(
        "flex size-full items-center justify-center rounded-full bg-foreground/[0.06] text-xs font-medium text-foreground group-data-[size=lg]/avatar:text-sm group-data-[size=sm]/avatar:text-[0.625rem]",
        className,
      )}
      {...props}
    />
  );
}

export function AvatarGroup({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="avatar-group"
      className={twMerge(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className,
      )}
      {...props}
    />
  );
}

export function AvatarGroupCount({
  className,
  ...props
}: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="avatar-group-count"
      className={twMerge(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-xs font-medium text-foreground ring-2 ring-background",
        className,
      )}
      {...props}
    />
  );
}

import * as PopoverPrimitive from "@radix-ui/react-popover";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

export type PopoverProps = ComponentPropsWithRef<typeof PopoverPrimitive.Root>;

export function Popover(props: PopoverProps): ReactElement {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

export function PopoverTrigger(
  props: ComponentPropsWithRef<typeof PopoverPrimitive.Trigger>,
): ReactElement {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

export function PopoverAnchor(
  props: ComponentPropsWithRef<typeof PopoverPrimitive.Anchor>,
): ReactElement {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export function PopoverClose(
  props: ComponentPropsWithRef<typeof PopoverPrimitive.Close>,
): ReactElement {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

export function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: ComponentPropsWithRef<typeof PopoverPrimitive.Content>): ReactElement {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={twMerge(
          "z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-lg border border-input bg-card p-4 text-sm text-card-foreground shadow-lg outline-none",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

export function PopoverHeader({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="popover-header"
      className={twMerge("flex flex-col gap-1 text-sm", className)}
      {...props}
    />
  );
}

export function PopoverTitle({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div data-slot="popover-title" className={twMerge("font-medium", className)} {...props} />
  );
}

export function PopoverDescription({
  className,
  ...props
}: ComponentPropsWithRef<"p">): ReactElement {
  return (
    <p
      data-slot="popover-description"
      className={twMerge("text-muted-foreground", className)}
      {...props}
    />
  );
}

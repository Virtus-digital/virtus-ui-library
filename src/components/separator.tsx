import * as SeparatorPrimitive from "@radix-ui/react-separator";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

export type SeparatorProps = ComponentPropsWithRef<typeof SeparatorPrimitive.Root>;

/** Decorative by default, so screen readers skip it. Pass `decorative={false}` when it separates meaningful groups. */
export function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps): ReactElement {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={twMerge(
        "shrink-0 bg-input data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className,
      )}
      {...props}
    />
  );
}

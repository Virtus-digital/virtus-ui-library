import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

export type LabelProps = ComponentPropsWithRef<"label">;

export function Label({ className, ...props }: LabelProps): ReactElement {
  return (
    <label
      data-slot="label"
      className={twMerge(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

export type InputProps = ComponentPropsWithRef<"input">;

export function Input({ className, type, ...props }: InputProps): ReactElement {
  return (
    <input
      type={type}
      data-slot="input"
      className={twMerge(
        "h-8 w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 py-1 text-base text-foreground outline-none transition-[color,background-color,box-shadow,border-color] placeholder:text-muted-foreground file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground md:text-sm",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "disabled:cursor-not-allowed disabled:bg-foreground/5 disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 focus-visible:aria-invalid:border-destructive focus-visible:aria-invalid:ring-destructive/30",
        className,
      )}
      {...props}
    />
  );
}

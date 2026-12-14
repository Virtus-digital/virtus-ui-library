import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

export type TextareaProps = ComponentPropsWithRef<"textarea">;

/** Grows with its content. Set `rows` or a height class to fix the size. */
export function Textarea({ className, ...props }: TextareaProps): ReactElement {
  return (
    <textarea
      data-slot="textarea"
      className={twMerge(
        "flex field-sizing-content min-h-16 w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 py-1.5 text-base text-foreground outline-none transition-[color,background-color,box-shadow,border-color] placeholder:text-muted-foreground md:text-sm",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "disabled:cursor-not-allowed disabled:bg-foreground/5 disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 focus-visible:aria-invalid:border-destructive focus-visible:aria-invalid:ring-destructive/30",
        className,
      )}
      {...props}
    />
  );
}

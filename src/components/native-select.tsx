import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

export type NativeSelectProps = Omit<ComponentPropsWithRef<"select">, "size"> & {
  size?: "sm" | "default";
};

/**
 * A styled native `<select>`. `className` goes on the wrapper, so width
 * classes such as `w-full` size the whole control.
 */
export function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps): ReactElement {
  return (
    <div
      data-slot="native-select-wrapper"
      className={twMerge("relative w-fit has-[select:disabled]:opacity-50", className)}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={twMerge(
          "h-8 w-full min-w-0 appearance-none rounded-md border border-input bg-transparent py-1 pr-8 pl-2.5 text-base text-foreground outline-none transition-[color,box-shadow,border-color] md:text-sm data-[size=sm]:h-7 data-[size=sm]:text-xs",
          "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          "disabled:cursor-not-allowed disabled:bg-foreground/5",
          "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 focus-visible:aria-invalid:border-destructive focus-visible:aria-invalid:ring-destructive/30",
        )}
        {...props}
      />
      <ChevronDown
        aria-hidden="true"
        data-slot="native-select-icon"
        className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

export function NativeSelectOption({
  className,
  ...props
}: ComponentPropsWithRef<"option">): ReactElement {
  return (
    <option
      data-slot="native-select-option"
      className={twMerge("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

export function NativeSelectOptGroup({
  className,
  ...props
}: ComponentPropsWithRef<"optgroup">): ReactElement {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={twMerge("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

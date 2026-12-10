import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

type AlertPartProps = ComponentPropsWithRef<"div">;
export type AlertProps = AlertPartProps & { variant?: "default" | "destructive" };

export function Alert({ className, variant = "default", ...props }: AlertProps): ReactElement {
  return (
    <div
      role="alert"
      data-slot="alert"
      data-variant={variant}
      className={twMerge(
        "grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-md border border-input bg-card px-2.5 py-2 text-sm text-card-foreground",
        "has-[>svg]:grid-cols-[1rem_1fr] has-[>svg]:gap-x-2 [&>svg]:mt-0.5 [&>svg]:size-4",
        "data-[variant=destructive]:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

export function AlertTitle({ className, ...props }: AlertPartProps): ReactElement {
  return (
    <div
      data-slot="alert-title"
      className={twMerge("col-start-2 font-medium", className)}
      {...props}
    />
  );
}

export function AlertDescription({ className, ...props }: AlertPartProps): ReactElement {
  return (
    <div
      data-slot="alert-description"
      className={twMerge(
        "col-start-2 text-muted-foreground in-data-[variant=destructive]:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

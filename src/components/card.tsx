import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

type CardPartProps = ComponentPropsWithRef<"div">;
export type CardProps = CardPartProps & { size?: "default" | "sm" };

export function Card({ className, size = "default", ...props }: CardProps): ReactElement {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={twMerge(
        "group/card flex flex-col gap-6 rounded-xl border border-input bg-card py-6 text-card-foreground data-[size=sm]:gap-4 data-[size=sm]:py-4",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: CardPartProps): ReactElement {
  return (
    <div
      data-slot="card-header"
      className={twMerge(
        "grid gap-2 px-6 has-[[data-slot=card-action]]:grid-cols-[1fr_auto] group-data-[size=sm]/card:px-4",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentPropsWithRef<"h2">): ReactElement {
  return (
    <h2
      data-slot="card-title"
      className={twMerge("font-semibold leading-none", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: ComponentPropsWithRef<"p">): ReactElement {
  return (
    <p
      data-slot="card-description"
      className={twMerge("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CardAction({ className, ...props }: CardPartProps): ReactElement {
  return (
    <div
      data-slot="card-action"
      className={twMerge(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: CardPartProps): ReactElement {
  return (
    <div
      data-slot="card-content"
      className={twMerge("px-6 group-data-[size=sm]/card:px-4", className)}
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }: CardPartProps): ReactElement {
  return (
    <div
      data-slot="card-footer"
      className={twMerge("flex items-center gap-2 px-6 group-data-[size=sm]/card:px-4", className)}
      {...props}
    />
  );
}

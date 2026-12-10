import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";
import { Label, type LabelProps } from "./label";

const fieldOrientations = {
  vertical: "flex-col",
  horizontal: "flex-row items-center [&>[data-slot=field-content]]:flex-1",
  responsive: "flex-col @sm:flex-row @sm:items-center @sm:[&>[data-slot=field-content]]:flex-1",
} as const;

export type FieldProps = ComponentPropsWithRef<"div"> & {
  orientation?: keyof typeof fieldOrientations;
};

export function Field({ className, orientation = "vertical", ...props }: FieldProps): ReactElement {
  return (
    <div
      data-slot="field"
      data-orientation={orientation}
      className={twMerge(
        "group/field flex w-full gap-2",
        fieldOrientations[orientation],
        className,
      )}
      {...props}
    />
  );
}

export function FieldGroup({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="field-group"
      className={twMerge("@container flex flex-col gap-4", className)}
      {...props}
    />
  );
}

export function FieldContent({ className, ...props }: ComponentPropsWithRef<"div">): ReactElement {
  return (
    <div
      data-slot="field-content"
      className={twMerge("flex min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}

export function FieldLabel({ className, ...props }: LabelProps): ReactElement {
  return (
    <Label
      data-slot="field-label"
      className={twMerge(
        "group-data-[invalid=true]/field:text-destructive group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: ComponentPropsWithRef<"p">): ReactElement {
  return (
    <p
      data-slot="field-description"
      className={twMerge("text-sm leading-5 text-muted-foreground", className)}
      {...props}
    />
  );
}

export type FieldErrorProps = ComponentPropsWithRef<"div"> & {
  errors?: readonly ({ message?: string } | undefined)[];
};

export function FieldError({
  children,
  className,
  errors,
  ...props
}: FieldErrorProps): ReactElement | null {
  const messages = [...new Set(errors?.flatMap((error) => error?.message || []) ?? [])];
  const content =
    children ??
    (messages.length > 1 ? (
      <ul className="list-disc space-y-1 pl-4">
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    ) : (
      messages[0]
    ));

  if (content == null || content === false || content === "") return null;

  return (
    <div
      data-slot="field-error"
      className={twMerge("text-sm leading-5 text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  );
}

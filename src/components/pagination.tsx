import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { buttonVariants, type ButtonProps } from "./button";

export function Pagination({ className, ...props }: ComponentPropsWithRef<"nav">): ReactElement {
  return (
    <nav
      aria-label="pagination"
      data-slot="pagination"
      className={twMerge("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

export function PaginationContent({
  className,
  ...props
}: ComponentPropsWithRef<"ul">): ReactElement {
  return (
    <ul
      data-slot="pagination-content"
      className={twMerge("flex flex-row items-center gap-1", className)}
      {...props}
    />
  );
}

export function PaginationItem(props: ComponentPropsWithRef<"li">): ReactElement {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkOwnProps = {
  isActive?: boolean;
  size?: ButtonProps["size"];
};

/**
 * With `href` it renders a link. Without `href` it renders a button, for
 * pages held in client state: pass `onClick` and, at the ends, `disabled`.
 */
export type PaginationLinkProps = PaginationLinkOwnProps &
  (
    | (ComponentPropsWithRef<"a"> & { href: string })
    | (ComponentPropsWithRef<"button"> & { href?: undefined })
  );

export function PaginationLink(props: PaginationLinkProps): ReactElement {
  const { className, isActive, size = "icon", ...rest } = props;
  const shared = {
    "aria-current": isActive ? ("page" as const) : undefined,
    "data-slot": "pagination-link",
    "data-active": isActive || undefined,
    className: twMerge(buttonVariants({ variant: isActive ? "outline" : "ghost", size }), className),
  };

  if (rest.href === undefined) {
    return <button type="button" {...(rest as ComponentPropsWithRef<"button">)} {...shared} />;
  }
  return <a {...(rest as ComponentPropsWithRef<"a">)} {...shared} />;
}

export type PaginationStepProps = PaginationLinkProps & {
  /** The visible label. Pass a translated string; it hides below the `sm` breakpoint. */
  label?: ReactNode;
};

export function PaginationPrevious({
  className,
  label = "Previous",
  ...props
}: PaginationStepProps): ReactElement {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={twMerge("gap-1 px-2.5", className)}
      {...props}
    >
      <ChevronLeft aria-hidden="true" />
      <span className="hidden sm:block">{label}</span>
    </PaginationLink>
  );
}

export function PaginationNext({
  className,
  label = "Next",
  ...props
}: PaginationStepProps): ReactElement {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={twMerge("gap-1 px-2.5", className)}
      {...props}
    >
      <span className="hidden sm:block">{label}</span>
      <ChevronRight aria-hidden="true" />
    </PaginationLink>
  );
}

export function PaginationEllipsis({
  className,
  ...props
}: ComponentPropsWithRef<"span">): ReactElement {
  return (
    <span
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      className={twMerge("flex size-8 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
    </span>
  );
}

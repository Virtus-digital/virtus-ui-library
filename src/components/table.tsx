import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { twMerge } from "tailwind-merge";

/** A table that scrolls sideways inside its container when it is too wide. */
export function Table({ className, ...props }: ComponentPropsWithRef<"table">): ReactElement {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={twMerge("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({
  className,
  ...props
}: ComponentPropsWithRef<"thead">): ReactElement {
  return (
    <thead
      data-slot="table-header"
      className={twMerge("bg-foreground/[0.03] [&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: ComponentPropsWithRef<"tbody">): ReactElement {
  return (
    <tbody
      data-slot="table-body"
      className={twMerge("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

export function TableFooter({
  className,
  ...props
}: ComponentPropsWithRef<"tfoot">): ReactElement {
  return (
    <tfoot
      data-slot="table-footer"
      className={twMerge(
        "border-t border-input bg-foreground/[0.03] font-medium [&>tr]:last:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

/** Set `data-state="selected"` on a selected row to highlight it. */
export function TableRow({ className, ...props }: ComponentPropsWithRef<"tr">): ReactElement {
  return (
    <tr
      data-slot="table-row"
      className={twMerge(
        "border-b border-input transition-colors hover:bg-foreground/[0.03] data-[state=selected]:bg-primary/5",
        className,
      )}
      {...props}
    />
  );
}

export function TableHead({ className, ...props }: ComponentPropsWithRef<"th">): ReactElement {
  return (
    <th
      data-slot="table-head"
      className={twMerge(
        "h-10 px-4 text-left align-middle font-medium whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:w-px [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}

export type TableSortDirection = "ascending" | "descending" | "none";

export type TableSortHeadProps = Omit<ComponentPropsWithRef<"th">, "aria-sort" | "onClick"> & {
  /** Sets `aria-sort` on the header and picks the arrow icon. */
  sortDirection?: TableSortDirection;
  /** Called when the header button is clicked. The table decides the next direction. */
  onSort?: () => void;
};

const sortIcons = { ascending: ArrowUp, descending: ArrowDown, none: ArrowUpDown } as const;

/** A column header with a sort button. Align it with `className`, such as `text-right` for numbers. */
export function TableSortHead({
  children,
  sortDirection = "none",
  onSort,
  ...props
}: TableSortHeadProps): ReactElement {
  const Icon = sortIcons[sortDirection];
  return (
    <TableHead aria-sort={sortDirection} {...props}>
      <button
        type="button"
        data-slot="table-sort-button"
        data-sorted={sortDirection !== "none" || undefined}
        onClick={onSort}
        className="-mx-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-medium outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[sorted]:text-foreground"
      >
        {children}
        <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      </button>
    </TableHead>
  );
}

export function TableCell({ className, ...props }: ComponentPropsWithRef<"td">): ReactElement {
  return (
    <td
      data-slot="table-cell"
      className={twMerge(
        "px-4 py-3 align-middle whitespace-nowrap [&:has([role=checkbox])]:w-px [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}

export function TableCaption({
  className,
  ...props
}: ComponentPropsWithRef<"caption">): ReactElement {
  return (
    <caption
      data-slot="table-caption"
      className={twMerge("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

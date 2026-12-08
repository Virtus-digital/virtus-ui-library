import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import {
  cloneElement,
  isValidElement,
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { twMerge } from "tailwind-merge";

export const buttonVariants: (props?: ButtonVariantProps) => string = cva(
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md border-0 font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 not-disabled:not-aria-disabled:active:opacity-60 disabled:opacity-50 aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 [&_kbd]:inline-flex [&_kbd]:h-5 [&_kbd]:min-w-5 [&_kbd]:items-center [&_kbd]:justify-center [&_kbd]:rounded-sm [&_kbd]:bg-current/10 [&_kbd]:px-1 [&_kbd]:font-sans [&_kbd]:text-xs",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground not-disabled:not-aria-disabled:hover:bg-button-primary-hover not-disabled:not-aria-disabled:active:bg-primary [&_kbd]:bg-background/20",
        secondary:
          "bg-secondary text-secondary-foreground not-disabled:not-aria-disabled:hover:bg-button-secondary-hover not-disabled:not-aria-disabled:active:bg-secondary",
        outline:
          "inset-ring inset-ring-input bg-[var(--button-outline)] text-foreground not-disabled:not-aria-disabled:hover:bg-[var(--button-outline-hover)] not-disabled:not-aria-disabled:active:bg-[var(--button-outline)] not-disabled:not-aria-disabled:hover:text-accent-foreground active:text-foreground",
        ghost:
          "text-foreground not-disabled:not-aria-disabled:hover:bg-accent not-disabled:not-aria-disabled:active:bg-transparent not-disabled:not-aria-disabled:hover:text-accent-foreground active:text-foreground",
        destructive:
          "bg-button-destructive text-destructive not-disabled:not-aria-disabled:hover:bg-button-destructive-hover not-disabled:not-aria-disabled:active:bg-button-destructive focus-visible:inset-ring focus-visible:inset-ring-destructive/40 focus-visible:ring-button-destructive-ring",
        link: "text-link underline underline-offset-2 not-disabled:not-aria-disabled:hover:text-accent-foreground active:text-link",
      },
      size: {
        xs: "h-6 gap-1 px-2 text-xs [&_svg:not([class*=size-])]:size-3",
        sm: "h-7 gap-1 px-2.5 text-xs",
        default: "h-8 gap-1.5 px-2.5 text-sm",
        lg: "h-9 gap-1.5 px-2.5 text-sm",
        "icon-xs": "size-6 [&_svg:not([class*=size-])]:size-3",
        "icon-sm": "size-7",
        icon: "size-8",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonSize = "xs" | "sm" | "default" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-lg";
type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
type ButtonVariantProps = {
  variant?: ButtonVariant | null;
  size?: ButtonSize | null;
};

export type ButtonProps = ComponentPropsWithRef<"button"> &
  ButtonVariantProps & {
    asChild?: boolean;
    loading?: boolean;
  };

export function Button({
  asChild = false,
  children,
  className,
  disabled = false,
  loading = false,
  onClickCapture,
  size = "default",
  type = "button",
  variant = "default",
  ...props
}: ButtonProps): ReactElement {
  const inactive = disabled || loading;
  const classes = twMerge(buttonVariants({ variant, size }), className);
  const iconOnly = size?.startsWith("icon");
  const spinner = loading && (
    <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />
  );

  if (asChild) {
    function handleClickCapture(event: MouseEvent<HTMLButtonElement>) {
      if (inactive) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      onClickCapture?.(event);
    }

    const child =
      loading && isValidElement<{ children?: ReactNode }>(children)
        ? cloneElement(children, {}, spinner, iconOnly ? null : children.props.children)
        : children;

    return (
      <Slot
        {...props}
        aria-busy={loading || props["aria-busy"]}
        aria-disabled={inactive || props["aria-disabled"]}
        className={classes}
        data-slot="button"
        onClickCapture={handleClickCapture}
        tabIndex={inactive ? -1 : props.tabIndex}
      >
        {child}
      </Slot>
    );
  }

  return (
    <button
      {...props}
      aria-busy={loading || props["aria-busy"]}
      className={classes}
      data-slot="button"
      disabled={inactive}
      onClickCapture={onClickCapture}
      type={type}
    >
      {spinner}
      {(!loading || !iconOnly) && children}
    </button>
  );
}

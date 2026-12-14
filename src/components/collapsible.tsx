import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import type { ComponentPropsWithRef, ReactElement } from "react";

export type CollapsibleProps = ComponentPropsWithRef<typeof CollapsiblePrimitive.Root>;

export function Collapsible(props: CollapsibleProps): ReactElement {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

export function CollapsibleTrigger(
  props: ComponentPropsWithRef<typeof CollapsiblePrimitive.Trigger>,
): ReactElement {
  return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />;
}

export function CollapsibleContent(
  props: ComponentPropsWithRef<typeof CollapsiblePrimitive.Content>,
): ReactElement {
  return <CollapsiblePrimitive.Content data-slot="collapsible-content" {...props} />;
}

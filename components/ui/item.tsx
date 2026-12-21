import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

function ItemGroup({ className, asChild = false, ...props }: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Component = asChild ? Slot : "div";
  return <Component role="list" data-slot="item-group" className={cn("group/item-group", !asChild && "flex flex-col", className)} {...props} />;
}

const itemVariants = cva("group/item outline-none", {
  variants: {
    variant: {
      default: "flex flex-wrap items-center gap-4 rounded-lg border border-transparent p-4 text-sm transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
      outline: "flex flex-wrap items-center gap-4 rounded-lg border border-border p-4 text-sm transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
      muted: "flex flex-wrap items-center gap-4 rounded-lg border border-transparent bg-muted/50 p-4 text-sm",
      plain: "",
    },
  },
  defaultVariants: { variant: "default" },
});

function Item({ className, variant, asChild = false, ...props }: React.ComponentProps<"div"> & VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot : "div";
  return <Component role="listitem" data-slot="item" data-variant={variant || "default"} className={cn(itemVariants({ variant }), className)} {...props} />;
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("flex min-w-0 flex-1 flex-col gap-1", className)} {...props} />;
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("text-sm font-medium leading-snug", className)} {...props} />;
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="item-description" className={cn("text-sm font-normal leading-normal text-muted-foreground", className)} {...props} />;
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="item-actions" className={cn("flex items-center gap-2", className)} {...props} />;
}

export { ItemGroup, Item, ItemContent, ItemTitle, ItemDescription, ItemActions };

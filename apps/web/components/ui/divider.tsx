import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const dividerVariants = cva("shrink-0 bg-border", {
  variants: {
    orientation: {
      horizontal: "h-px w-full",
      vertical: "h-full w-px",
    },
    spacing: {
      none: "",
      sm: "",
      default: "",
      lg: "",
    },
  },
  compoundVariants: [
    { orientation: "horizontal", spacing: "sm", className: "my-2" },
    { orientation: "horizontal", spacing: "default", className: "my-4" },
    { orientation: "horizontal", spacing: "lg", className: "my-6" },
    { orientation: "vertical", spacing: "sm", className: "mx-2" },
    { orientation: "vertical", spacing: "default", className: "mx-4" },
    { orientation: "vertical", spacing: "lg", className: "mx-6" },
  ],
  defaultVariants: {
    orientation: "horizontal",
    spacing: "default",
  },
});

export interface DividerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dividerVariants> {}

function Divider({
  className,
  orientation,
  spacing,
  role = "separator",
  ...props
}: DividerProps) {
  return (
    <div
      role={role}
      aria-orientation={orientation ?? "horizontal"}
      className={cn(dividerVariants({ orientation, spacing }), className)}
      {...props}
    />
  );
}

export { Divider, dividerVariants };

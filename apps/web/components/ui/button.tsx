import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { disabledStyles, focusRing } from "@/lib/ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded font-sans font-medium transition-colors",
    focusRing,
    disabledStyles,
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-indigo text-paper hover:bg-indigo-deep active:bg-indigo-deep",
        secondary:
          "border border-indigo bg-transparent text-indigo hover:bg-indigo/8 active:bg-indigo/12",
        ghost:
          "bg-transparent text-ink hover:bg-sand active:bg-sand/80",
        /** @deprecated Use `secondary` instead. Kept for legacy imports. */
        outline:
          "border border-indigo bg-transparent text-indigo hover:bg-indigo/8 active:bg-indigo/12",
      },
      size: {
        sm: "h-8 px-3 text-14",
        default: "h-10 px-4 text-14",
        lg: "h-11 px-6 text-16",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

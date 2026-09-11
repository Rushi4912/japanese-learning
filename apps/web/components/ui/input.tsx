import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { disabledStyles, focusRing } from "@/lib/ui";
import { cn } from "@/lib/utils";

const inputVariants = cva(
  [
    "w-full rounded border border-border bg-paper px-3 font-sans text-16 text-ink",
    "placeholder:text-ink-soft",
    "transition-colors",
    focusRing,
    disabledStyles,
  ].join(" "),
  {
    variants: {
      inputSize: {
        default: "h-10",
        sm: "h-8 text-14",
        lg: "h-11",
      },
    },
    defaultVariants: {
      inputSize: "default",
    },
  },
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", inputSize, ...props }, ref) => (
    <input
      type={type}
      className={cn(inputVariants({ inputSize }), className)}
      ref={ref}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input, inputVariants };

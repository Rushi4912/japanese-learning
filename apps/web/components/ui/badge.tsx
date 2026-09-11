import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const JLPT_LEVELS = ["N5", "N4", "N3", "N2", "N1"] as const;
export type JlptLevel = (typeof JLPT_LEVELS)[number];

const badgeVariants = cva(
  "inline-flex items-center rounded px-2 py-0.5 font-sans text-14 font-medium",
  {
    variants: {
      variant: {
        jlpt: "bg-indigo/12 text-indigo border border-indigo/20",
        default: "bg-indigo/12 text-indigo border border-indigo/20",
        success: "bg-success/12 text-success border border-success/25",
        muted: "bg-sand text-ink-soft border border-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  level?: JlptLevel;
}

function Badge({
  className,
  variant,
  level,
  children,
  ...props
}: BadgeProps) {
  const resolvedVariant = level ? "jlpt" : variant;
  const label = level ?? children;

  return (
    <span
      className={cn(badgeVariants({ variant: resolvedVariant }), className)}
      {...props}
    >
      {label}
    </span>
  );
}

export { Badge, badgeVariants };

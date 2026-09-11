"use client";

import { useEffect, useId } from "react";
import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HANKO_TRIGGER_LABELS, type HankoTrigger } from "@/lib/hanko";
import { cn } from "@/lib/utils";

/** Hand-tuned radii offsets for an organic, imperfect hanko edge. */
const EDGE_WOBBLE = [0, 2.2, -1.4, 2.8, -2, 1.6, -2.6, 1.2, -1.8, 2.4, -1, 2];

function buildIrregularCirclePath(
  cx: number,
  cy: number,
  radius: number,
): string {
  const segments = EDGE_WOBBLE.length;
  const coords = EDGE_WOBBLE.map((offset, index) => {
    const angle = (index / segments) * Math.PI * 2 - Math.PI / 2;
    const r = radius + offset;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r] as const;
  });

  const [firstX, firstY] = coords[0];
  const segmentsPath = coords
    .slice(1)
    .map(([x, y]) => `L ${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ");

  return `M ${firstX.toFixed(2)} ${firstY.toFixed(2)} ${segmentsPath} Z`;
}

const STAMP_PATH = buildIrregularCirclePath(50, 50, 42);
const INNER_PATH = buildIrregularCirclePath(50, 50, 36);

export interface HankoStampProps {
  show: boolean;
  onDismiss?: () => void;
  /** Defaults to 印; trigger-specific kanji used when `trigger` is set. */
  label?: string;
  trigger?: HankoTrigger | null;
  className?: string;
}

export function HankoStamp({
  show,
  onDismiss,
  label,
  trigger = null,
  className,
}: HankoStampProps) {
  const titleId = useId();
  const prefersReducedMotion = usePrefersReducedMotion();

  const displayLabel =
    label ?? (trigger ? HANKO_TRIGGER_LABELS[trigger] : "印");

  useEffect(() => {
    if (!show || !onDismiss) {
      return;
    }

    const duration = prefersReducedMotion ? 2200 : 2800;
    const timer = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(timer);
  }, [show, onDismiss, prefersReducedMotion]);

  if (!show) {
    return null;
  }

  const motionProps = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.35, ease: "easeOut" as const },
      }
    : {
        initial: { scale: 1.45, opacity: 0.5, y: -10 },
        animate: { scale: 1, opacity: 1, y: 0 },
        transition: {
          type: "spring" as const,
          stiffness: 520,
          damping: 28,
          mass: 0.85,
        },
      };

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-ink/25 p-4",
        className,
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onDismiss}
    >
      <span id={titleId} className="sr-only">
        Hanko stamp
      </span>

      <motion.div
        {...motionProps}
        className="pointer-events-none"
        onClick={(event) => event.stopPropagation()}
      >
        <svg
          viewBox="0 0 100 100"
          width={160}
          height={160}
          aria-hidden="true"
          className="drop-shadow-none"
        >
          <path
            d={STAMP_PATH}
            fill="var(--hanko)"
            opacity={0.92}
          />
          <path
            d={INNER_PATH}
            fill="none"
            stroke="var(--hanko)"
            strokeWidth={1.5}
            opacity={0.55}
          />
          <text
            x="50"
            y="54"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="var(--paper)"
            fontSize="28"
            fontFamily="var(--font-noto-sans-jp), sans-serif"
            opacity={0.95}
          >
            {displayLabel}
          </text>
        </svg>
      </motion.div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

import {
  adRenderer,
  getPlacementConfig,
  isAdNetworkConfigured,
  type AdPlacement,
} from "@/lib/ads";
import { cn } from "@/lib/utils";

export interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
}

/**
 * Reserved ad slot with CLS-safe min-height and lazy loading.
 *
 * STRUCTURAL RULE — enforced by ESLint (see eslint.config.mjs):
 * Do NOT import this component inside active flashcard/quiz study loops.
 * Allowed only on content pages, tool landing pages, and tool results screens.
 */
export function AdSlot({ placement, className }: AdSlotProps) {
  const config = getPlacementConfig(placement);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(!config.lazy);
  const [hasRendered, setHasRendered] = useState(false);
  const showPlaceholder = !isAdNetworkConfigured();

  useEffect(() => {
    if (!config.lazy) {
      return;
    }

    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [config.lazy]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || !isNearViewport || hasRendered || showPlaceholder) {
      return;
    }

    adRenderer.renderAd(placement, node);
    setHasRendered(true);

    return () => {
      adRenderer.destroyAd?.(placement, node);
    };
  }, [placement, isNearViewport, hasRendered, showPlaceholder]);

  return (
    <aside
      className={cn("w-full", className)}
      style={{ minHeight: config.minHeight }}
      aria-label={showPlaceholder ? `Ad placeholder: ${config.label}` : "Advertisement"}
    >
      <div
        ref={containerRef}
        className={cn(
          "flex h-full w-full items-center justify-center",
          showPlaceholder && "border border-dashed border-sand",
        )}
        style={{ minHeight: config.minHeight }}
        data-ad-placement={placement}
      >
        {showPlaceholder && (
          <span className="font-sans text-14 text-ink-soft">{config.label}</span>
        )}
      </div>
    </aside>
  );
}

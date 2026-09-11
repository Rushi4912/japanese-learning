import type { AdPlacement, AdPlacementConfig } from "./types";

/**
 * CLS-safe reserved heights per placement.
 * Sized for common mobile units (300×250 MPU, 320×100 banner) plus padding.
 */
export const AD_PLACEMENT_CONFIG: Record<AdPlacement, AdPlacementConfig> = {
  "in-content": {
    minHeight: 280,
    lazy: true,
    label: "in-content",
  },
  end: {
    minHeight: 280,
    lazy: true,
    label: "end",
  },
  "tool-results": {
    minHeight: 250,
    lazy: true,
    label: "tool-results",
  },
};

export const AD_PLACEMENTS = Object.keys(
  AD_PLACEMENT_CONFIG,
) as AdPlacement[];

export function getPlacementConfig(placement: AdPlacement): AdPlacementConfig {
  return AD_PLACEMENT_CONFIG[placement];
}

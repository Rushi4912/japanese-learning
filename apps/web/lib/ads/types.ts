/** Ad slot placements. Swap the renderer implementation — not these names. */
export type AdPlacement = "in-content" | "end" | "tool-results";

export interface AdPlacementConfig {
  /** Reserved min-height in px — prevents CLS when the ad fills in. */
  minHeight: number;
  /** Defer network call until the slot enters (or nears) the viewport. */
  lazy: boolean;
  /** Human-readable label for dev placeholders. */
  label: string;
}

export interface AdRenderer {
  renderAd(placement: AdPlacement, container: HTMLElement): void;
  destroyAd?(placement: AdPlacement, container: HTMLElement): void;
}

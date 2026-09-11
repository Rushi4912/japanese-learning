/**
 * True when a live ad network client ID is set.
 * When false, AdSlot renders a visible dev placeholder instead of calling the renderer.
 */
export function isAdNetworkConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim());
}

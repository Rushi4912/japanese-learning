import { AdSlot } from "@/components/layout/AdSlot";

/**
 * Structural ad injection for the content route group.
 * Pages under (content) never need to import AdSlot directly.
 */
export function ContentAdSlots() {
  return (
    <>
      <AdSlot placement="in-content" className="mt-10" />
      <AdSlot placement="end" className="mt-8" />
    </>
  );
}

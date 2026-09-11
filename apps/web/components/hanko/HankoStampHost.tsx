"use client";

import { HankoStamp } from "@/components/ui/HankoStamp";
import { useHankoStamp } from "@/hooks/use-hanko-stamp";

/**
 * Drop-in host that listens for global hanko trigger events.
 * Mount once on tool results / dashboard surfaces — not inside active study loops.
 */
export function HankoStampHost() {
  const { show, trigger, dismiss } = useHankoStamp();

  return <HankoStamp show={show} trigger={trigger} onDismiss={dismiss} />;
}

"use client";

import { persistHankoMilestone } from "@/lib/dashboard/actions";
import { emitHankoTrigger } from "@/lib/hanko/events";
import type { HankoTrigger } from "@/lib/hanko/types";

/** Show the hanko stamp and persist it for the dashboard milestone row. */
export function triggerHanko(trigger: HankoTrigger): void {
  emitHankoTrigger(trigger);
  void persistHankoMilestone(trigger);
}

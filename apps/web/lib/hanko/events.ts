import type { HankoTrigger } from "./types";

type HankoTriggerListener = (trigger: HankoTrigger) => void;

const listeners = new Set<HankoTriggerListener>();

/** Subscribe to hanko stamp events. Returns an unsubscribe function. */
export function subscribeHankoTrigger(
  listener: HankoTriggerListener,
): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Fire a hanko stamp from anywhere in the app.
 * Wire at: kana-trainer session complete, streak milestones, SRS mastery.
 */
export function emitHankoTrigger(trigger: HankoTrigger): void {
  for (const listener of listeners) {
    listener(trigger);
  }
}

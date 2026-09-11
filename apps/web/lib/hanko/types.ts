/** The three app-wide hanko stamp triggers. */
export const HANKO_TRIGGERS = {
  SESSION_COMPLETE: "session-complete",
  STREAK_MILESTONE: "streak-milestone",
  SRS_MASTERY: "srs-mastery",
} as const;

export type HankoTrigger =
  (typeof HANKO_TRIGGERS)[keyof typeof HANKO_TRIGGERS];

export const HANKO_TRIGGER_LABELS: Record<HankoTrigger, string> = {
  [HANKO_TRIGGERS.SESSION_COMPLETE]: "完",
  [HANKO_TRIGGERS.STREAK_MILESTONE]: "継",
  [HANKO_TRIGGERS.SRS_MASTERY]: "習",
};

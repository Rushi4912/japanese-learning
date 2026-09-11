import { JLPT_LEVELS, type JlptLevel } from "@/components/ui/badge";

export function isJlptLevel(value: string): value is JlptLevel {
  return JLPT_LEVELS.includes(value.toUpperCase() as JlptLevel);
}

export function normalizeJlptLevel(value: string): JlptLevel | null {
  const upper = value.toUpperCase();
  return isJlptLevel(upper) ? upper : null;
}

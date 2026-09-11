"use client";

import { useCallback, useEffect, useState } from "react";

import {
  subscribeHankoTrigger,
  type HankoTrigger,
} from "@/lib/hanko";

export interface UseHankoStampResult {
  show: boolean;
  trigger: HankoTrigger | null;
  /** Show the stamp manually or via a specific trigger type. */
  stamp: (trigger?: HankoTrigger) => void;
  dismiss: () => void;
}

export function useHankoStamp(): UseHankoStampResult {
  const [show, setShow] = useState(false);
  const [trigger, setTrigger] = useState<HankoTrigger | null>(null);

  const stamp = useCallback((nextTrigger?: HankoTrigger) => {
    setTrigger(nextTrigger ?? null);
    setShow(true);
  }, []);

  const dismiss = useCallback(() => {
    setShow(false);
    setTrigger(null);
  }, []);

  useEffect(() => {
    return subscribeHankoTrigger((eventTrigger) => {
      stamp(eventTrigger);
    });
  }, [stamp]);

  return { show, trigger, stamp, dismiss };
}

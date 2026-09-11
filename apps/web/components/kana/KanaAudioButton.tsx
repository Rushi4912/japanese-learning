"use client";

import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";

import { getKanaAudioPath, type KanaEntry } from "@/lib/kana";
import { cn } from "@/lib/utils";

interface KanaAudioButtonProps {
  entry: KanaEntry;
  className?: string;
  sticky?: boolean;
}

export function KanaAudioButton({
  entry,
  className,
  sticky = false,
}: KanaAudioButtonProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [error, setError] = useState(false);

  const play = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    try {
      setError(false);
      audio.currentTime = 0;
      await audio.play();
    } catch {
      setError(true);
    }
  };

  const wrapperClass = sticky
    ? "fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-reading sm:left-auto sm:right-8 sm:mx-0 sm:w-auto"
    : undefined;

  return (
    <div className={wrapperClass}>
      <audio ref={audioRef} src={getKanaAudioPath(entry)} preload="none" />
      <button
        type="button"
        onClick={play}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded border border-indigo bg-indigo px-5 py-3 font-sans text-16 font-medium text-paper transition-colors hover:bg-indigo-deep sm:w-auto",
          className,
        )}
        aria-label={`Play audio for ${entry.character} (${entry.romaji})`}
      >
        <Volume2 className="h-5 w-5 shrink-0" aria-hidden />
        Listen
      </button>
      {error && (
        <p className="mt-2 text-center font-sans text-14 text-ink-soft sm:text-left">
          Audio file not available yet.
        </p>
      )}
    </div>
  );
}

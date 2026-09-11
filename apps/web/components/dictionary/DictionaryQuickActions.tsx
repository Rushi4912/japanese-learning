"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ListPlus, Volume2 } from "lucide-react";

import { addVocabToDeck } from "@/lib/flashcards/actions";
import { getVocabAudioPath } from "@/lib/dictionary/audio";
import { cn } from "@/lib/utils";

interface DictionaryQuickActionsProps {
  slug: string;
  word: string;
  romaji: string;
}

export function DictionaryQuickActions({
  slug,
  word,
  romaji,
}: DictionaryQuickActionsProps) {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioError, setAudioError] = useState(false);
  const [deckState, setDeckState] = useState<"idle" | "loading" | "saved" | "error">(
    "idle",
  );
  const [deckMessage, setDeckMessage] = useState<string | null>(null);

  const play = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    try {
      setAudioError(false);
      audio.currentTime = 0;
      await audio.play();
    } catch {
      setAudioError(true);
    }
  };

  const handleAddToDeck = async () => {
    setDeckState("loading");
    setDeckMessage(null);

    try {
      await addVocabToDeck(slug);
      setDeckState("saved");
      setDeckMessage("Added to your deck.");
    } catch (caught) {
      const message =
        caught instanceof Error ? caught.message : "Could not add to deck.";
      if (message.includes("Sign in")) {
        router.push(`/login?redirectTo=/dictionary/${slug}`);
        return;
      }
      setDeckState("error");
      setDeckMessage(message);
    }
  };

  return (
    <div
      className={cn(
        "fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-reading",
        "sm:left-auto sm:right-8 sm:mx-0",
      )}
    >
      <div
        className="flex gap-2 rounded border border-border bg-paper p-2 shadow-none"
        role="toolbar"
        aria-label={`Quick actions for ${word}`}
      >
        <audio ref={audioRef} src={getVocabAudioPath(slug)} preload="none" />
        <button
          type="button"
          onClick={play}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-indigo bg-indigo px-4 py-2.5 font-sans text-14 font-medium text-paper transition-colors hover:bg-indigo-deep sm:flex-none"
          aria-label={`Play audio for ${word} (${romaji})`}
        >
          <Volume2 className="h-4 w-4 shrink-0" aria-hidden />
          Listen
        </button>
        <button
          type="button"
          onClick={handleAddToDeck}
          disabled={deckState === "loading" || deckState === "saved"}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-border bg-sand px-4 py-2.5 font-sans text-14 font-medium text-ink transition-colors hover:bg-paper sm:flex-none disabled:opacity-60"
          aria-label={`Add ${word} to deck`}
        >
          <ListPlus className="h-4 w-4 shrink-0" aria-hidden />
          {deckState === "loading"
            ? "Saving…"
            : deckState === "saved"
              ? "In deck"
              : "Add to deck"}
        </button>
      </div>
      {(audioError || deckMessage) && (
        <p className="mt-2 text-center font-sans text-14 text-ink-soft sm:text-right">
          {audioError ? "Audio file not available yet." : deckMessage}
          {deckState === "saved" && (
            <>
              {" "}
              <Link href="/tools/flashcards" className="text-indigo hover:underline">
                Review
              </Link>
            </>
          )}
        </p>
      )}
    </div>
  );
}

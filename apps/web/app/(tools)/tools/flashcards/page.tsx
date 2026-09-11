import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { FlashcardStudy } from "@/components/tools/FlashcardStudy";
import { Button } from "@/components/ui/button";
import {
  getDueCards,
  getUserDecks,
  SESSION_BATCH_SIZE,
} from "@/lib/flashcards";
import { buildMetadata } from "@/lib/seo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Flashcards — Sakura Sensei",
  description:
    "Review vocabulary and kanji with spaced repetition. Study sessions run ad-free.",
  path: "/tools/flashcards",
  noIndex: true,
});

interface PageProps {
  searchParams: Promise<{ deck?: string }>;
}

export default async function FlashcardsPage({ searchParams }: PageProps) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto max-w-lg px-4 py-8">
        <h1 className="font-display text-32 font-semibold text-ink">
          Flashcards
        </h1>
        <p className="mt-3 font-sans text-16 text-ink-soft">
          Connect Supabase to enable deck sync and spaced repetition.
        </p>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirectTo=/tools/flashcards");
  }

  const { deck: deckParam } = await searchParams;
  const decks = await getUserDecks(supabase, user.id);
  const selectedDeckId =
    deckParam && decks.some((deck) => deck.id === deckParam)
      ? deckParam
      : undefined;

  const dueCards = await getDueCards(supabase, user.id, {
    deckId: selectedDeckId,
    limit: SESSION_BATCH_SIZE,
  });

  const totalDue = decks.reduce((sum, deck) => sum + deck.dueCount, 0);

  if (dueCards.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-8">
        <h1 className="font-display text-32 font-semibold text-ink">
          Flashcards
        </h1>
        <p className="mt-3 font-sans text-16 text-ink-soft">
          {decks.length === 0
            ? "Your deck is empty. Save words from dictionary entries to start reviewing."
            : "Nothing due right now — come back when cards are scheduled or add more words."}
        </p>
        {decks.length > 0 && (
          <p className="mt-2 font-sans text-14 text-ink-soft">
            {totalDue} card{totalDue === 1 ? "" : "s"} due across{" "}
            {decks.length} deck{decks.length === 1 ? "" : "s"}.
          </p>
        )}
        <div className="mt-8">
          <Button type="button" asChild>
            <Link href="/dictionary">Browse dictionary</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <FlashcardStudy
      decks={decks}
      initialCards={dueCards}
      selectedDeckId={selectedDeckId}
    />
  );
}

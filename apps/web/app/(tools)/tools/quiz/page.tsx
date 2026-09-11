import type { Metadata } from "next";

import { QuizTool } from "@/components/quiz/QuizTool";
import { buildMetadata } from "@/lib/seo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Quiz — Sakura Sensei",
  description:
    "Vocabulary, kanji, and listening quizzes by JLPT level or from your deck.",
  path: "/tools/quiz",
  noIndex: true,
});

export default async function QuizPage() {
  let isAuthenticated = false;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    isAuthenticated = Boolean(user);
  }

  return <QuizTool isAuthenticated={isAuthenticated} />;
}

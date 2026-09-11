"use server";

import { revalidatePath } from "next/cache";

import { recordStudyActivity } from "@/lib/dashboard/actions";
import { createClient } from "@/lib/supabase/server";

export interface SaveQuizAttemptInput {
  quizType: string;
  score: number;
  total: number;
  details?: Record<string, unknown>;
}

export async function saveQuizAttempt(
  input: SaveQuizAttemptInput,
): Promise<{ saved: boolean }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { saved: false };
  }

  if (input.total <= 0 || input.score < 0 || input.score > input.total) {
    throw new Error("Invalid quiz score.");
  }

  const { error } = await supabase.from("quiz_attempts").insert({
    user_id: user.id,
    quiz_type: input.quizType,
    score: input.score,
    total: input.total,
    details: input.details ?? null,
    completed_at: new Date().toISOString(),
  });

  if (error) {
    throw error;
  }

  await recordStudyActivity();

  revalidatePath("/dashboard");

  return { saved: true };
}

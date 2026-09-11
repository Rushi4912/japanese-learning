"use server";

import { revalidatePath } from "next/cache";

import { computeStreakAfterActivity, toUtcDateString } from "@/lib/streak";
import type { HankoTrigger } from "@/lib/hanko/types";
import { createClient } from "@/lib/supabase/server";

/** Record that the user studied today — updates streak and optional streak hanko. */
export async function recordStudyActivity(): Promise<{
  streakCount: number;
  streakMilestone: boolean;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { streakCount: 0, streakMilestone: false };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("streak_count, last_active")
    .eq("id", user.id)
    .single();

  if (profileError) {
    throw profileError;
  }

  const today = toUtcDateString();
  const update = computeStreakAfterActivity(
    profile.streak_count,
    profile.last_active,
    today,
  );

  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      streak_count: update.streakCount,
      last_active: update.lastActive,
    })
    .eq("id", user.id);

  if (updateError) {
    throw updateError;
  }

  const streakMilestone = update.hitMilestone !== null;

  revalidatePath("/dashboard");

  return { streakCount: update.streakCount, streakMilestone };
}

export async function persistHankoMilestone(
  trigger: HankoTrigger,
): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  await insertHankoMilestone(supabase, user.id, trigger);
  revalidatePath("/dashboard");
}

async function insertHankoMilestone(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  trigger: HankoTrigger,
): Promise<void> {
  const { error } = await supabase.from("hanko_milestones").insert({
    user_id: userId,
    trigger,
  });

  if (error) {
    throw error;
  }
}

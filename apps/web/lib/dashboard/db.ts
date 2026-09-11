import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  DashboardData,
  HankoMilestoneItem,
  QuizActivityItem,
} from "@/lib/dashboard/types";
import type { HankoTrigger } from "@/lib/hanko/types";
import {
  endOfUtcDayIso,
  getDisplayStreak,
  isStreakBroken,
  toUtcDateString,
} from "@/lib/streak";

const RECENT_QUIZZES_LIMIT = 8;
const HANKO_MILESTONES_LIMIT = 6;

interface ProfileRow {
  display_name: string | null;
  streak_count: number;
  last_active: string | null;
}

/**
 * Count cards due by end of today (UTC).
 *
 * Uses idx_deck_cards_user_next_review (user_id, next_review_at):
 * Postgres can satisfy user_id = ? AND next_review_at <= ? via that composite index.
 */
export async function countCardsDueToday(
  supabase: SupabaseClient,
  userId: string,
): Promise<number> {
  const endOfToday = endOfUtcDayIso();

  const { count, error } = await supabase
    .from("deck_cards")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .or(`next_review_at.is.null,next_review_at.lte.${endOfToday}`);

  if (error) {
    throw error;
  }

  return count ?? 0;
}

export async function syncBrokenStreak(
  supabase: SupabaseClient,
  userId: string,
  profile: ProfileRow,
): Promise<ProfileRow> {
  const today = toUtcDateString();

  if (!isStreakBroken(profile.last_active, today) || profile.streak_count === 0) {
    return profile;
  }

  const { error } = await supabase
    .from("profiles")
    .update({ streak_count: 0 })
    .eq("id", userId);

  if (error) {
    throw error;
  }

  return { ...profile, streak_count: 0 };
}

export async function getRecentQuizAttempts(
  supabase: SupabaseClient,
  userId: string,
): Promise<QuizActivityItem[]> {
  const { data, error } = await supabase
    .from("quiz_attempts")
    .select("id, quiz_type, score, total, completed_at")
    .eq("user_id", userId)
    .order("completed_at", { ascending: false })
    .limit(RECENT_QUIZZES_LIMIT);

  if (error) {
    throw error;
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    quizType: row.quiz_type,
    score: row.score,
    total: row.total,
    completedAt: row.completed_at,
  }));
}

export async function getRecentHankoMilestones(
  supabase: SupabaseClient,
  userId: string,
): Promise<HankoMilestoneItem[]> {
  const { data, error } = await supabase
    .from("hanko_milestones")
    .select("id, trigger, earned_at")
    .eq("user_id", userId)
    .order("earned_at", { ascending: false })
    .limit(HANKO_MILESTONES_LIMIT);

  if (error) {
    throw error;
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    trigger: row.trigger as HankoTrigger,
    earnedAt: row.earned_at,
  }));
}

export async function getDashboardData(
  supabase: SupabaseClient,
  userId: string,
): Promise<DashboardData> {
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("display_name, streak_count, last_active")
    .eq("id", userId)
    .single();

  if (profileError) {
    throw profileError;
  }

  const syncedProfile = await syncBrokenStreak(supabase, userId, profile);
  const today = toUtcDateString();

  const [dueToday, recentQuizzes, hankoMilestones] = await Promise.all([
    countCardsDueToday(supabase, userId),
    getRecentQuizAttempts(supabase, userId),
    getRecentHankoMilestones(supabase, userId),
  ]);

  return {
    stats: {
      dueToday,
      streak: getDisplayStreak(
        syncedProfile.streak_count,
        syncedProfile.last_active,
        today,
      ),
      displayName: syncedProfile.display_name,
    },
    recentQuizzes,
    hankoMilestones,
  };
}

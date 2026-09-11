import type { HankoTrigger } from "@/lib/hanko/types";

export interface DashboardStats {
  dueToday: number;
  streak: number;
  displayName: string | null;
}

export interface QuizActivityItem {
  id: string;
  quizType: string;
  score: number;
  total: number;
  completedAt: string;
}

export interface HankoMilestoneItem {
  id: string;
  trigger: HankoTrigger;
  earnedAt: string;
}

export interface DashboardData {
  stats: DashboardStats;
  recentQuizzes: QuizActivityItem[];
  hankoMilestones: HankoMilestoneItem[];
}

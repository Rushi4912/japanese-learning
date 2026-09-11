import { NextResponse } from "next/server";

import { JLPT_LEVELS, type JlptLevel } from "@/components/ui/badge";
import { generateQuiz } from "@/lib/quiz/generate";
import { QUIZ_MODES, QUIZ_SOURCES, type QuizMode, type QuizSource } from "@/lib/quiz/types";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

function parseJlptLevel(value: unknown): JlptLevel | undefined {
  if (typeof value !== "string") {
    return undefined;
  }
  const upper = value.toUpperCase();
  return JLPT_LEVELS.includes(upper as JlptLevel)
    ? (upper as JlptLevel)
    : undefined;
}

function parseMode(value: unknown): QuizMode | null {
  return typeof value === "string" &&
    QUIZ_MODES.includes(value as QuizMode)
    ? (value as QuizMode)
    : null;
}

function parseSource(value: unknown): QuizSource | null {
  return typeof value === "string" &&
    QUIZ_SOURCES.includes(value as QuizSource)
    ? (value as QuizSource)
    : null;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const source = parseSource(payload.source);
  const mode = parseMode(payload.mode);
  const jlptLevel = parseJlptLevel(payload.jlptLevel);
  const count =
    typeof payload.count === "number" && Number.isFinite(payload.count)
      ? payload.count
      : undefined;

  if (!source || !mode) {
    return NextResponse.json(
      { error: "source and mode are required." },
      { status: 400 },
    );
  }

  if (source === "jlpt" && !jlptLevel) {
    return NextResponse.json(
      { error: "jlptLevel is required for JLPT quizzes." },
      { status: 400 },
    );
  }

  if (!isSupabaseConfigured()) {
    if (source === "deck") {
      return NextResponse.json(
        { error: "Sign in to quiz your deck." },
        { status: 401 },
      );
    }
  }

  const supabase = isSupabaseConfigured() ? await createClient() : null;
  const user = supabase
    ? (await supabase.auth.getUser()).data.user
    : null;

  if (source === "deck" && !user) {
    return NextResponse.json(
      { error: "Sign in to quiz your deck." },
      { status: 401 },
    );
  }

  try {
    const quiz = await generateQuiz(
      { source, mode, jlptLevel, count },
      supabase ?? null,
      user?.id ?? null,
    );

    return NextResponse.json(quiz);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not generate quiz.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { LoginForm } from "@/components/auth/LoginForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Sign in — Sakura Sensei",
  description: "Sign in to save decks, track quiz progress, and sync study tools.",
  path: "/login",
  noIndex: true,
});

export default async function LoginPage() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      redirect("/");
    }
  }

  return (
    <article>
      <header className="border-b border-border pb-8">
        <h1 className="font-display text-32 font-semibold text-ink">Sign in</h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          Pick up where you left off — decks, quiz history, and study tools stay
          with your account.
        </p>
      </header>

      <Card className="mt-8" border="default">
        <CardHeader>
          <CardTitle>Email and password</CardTitle>
          <CardDescription>
            No social logins yet — just the basics for now.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </CardContent>
      </Card>

      <p className="mt-8 font-sans text-14 text-ink-soft">
        By signing in you agree to our{" "}
        <Link href="/terms" className="text-indigo hover:underline">
          terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-indigo hover:underline">
          privacy policy
        </Link>
        .
      </p>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { SignupForm } from "@/components/auth/SignupForm";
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
  title: "Create account — Sakura Sensei",
  description:
    "Create a free Sakura Sensei account to save decks and track your Japanese study progress.",
  path: "/signup",
  noIndex: true,
});

export default async function SignupPage() {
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
        <h1 className="font-display text-32 font-semibold text-ink">
          Create account
        </h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          Free to start. Save vocabulary decks and keep quiz scores across
          devices.
        </p>
      </header>

      <Card className="mt-8" border="default">
        <CardHeader>
          <CardTitle>Email and password</CardTitle>
          <CardDescription>
            We will send a confirmation link if your project requires email
            verification.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={null}>
            <SignupForm />
          </Suspense>
        </CardContent>
      </Card>

      <p className="mt-8 font-sans text-14 text-ink-soft">
        Already learning with us?{" "}
        <Link href="/login" className="text-indigo hover:underline">
          Sign in
        </Link>
        . By creating an account you agree to our{" "}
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

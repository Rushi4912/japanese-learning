import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { HankoDemo } from "@/components/style-guide/hanko-demo";
import { UiPrimitives } from "@/components/style-guide/ui-primitives";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Style Guide (dev only)",
  robots: { index: false, follow: false },
};

const lightTokens: CSSProperties = {
  "--paper": "#f7f5f0",
  "--ink": "#1e1b16",
  "--ink-soft": "#5a5548",
  "--indigo": "#2b4570",
  "--indigo-deep": "#1a2e4a",
  "--hanko": "#b23a2f",
  "--error": "#b23a2f",
  "--sand": "#e8e2d4",
  "--success": "#3f7d4c",
  "--background": "#f7f5f0",
  "--foreground": "#1e1b16",
  "--border": "#e8e2d4",
} as CSSProperties;

const darkTokens: CSSProperties = {
  "--paper": "#1e1c17",
  "--ink": "#edeae2",
  "--ink-soft": "#a8a296",
  "--indigo": "#2b4570",
  "--indigo-deep": "#1a2e4a",
  "--hanko": "#b23a2f",
  "--error": "#b23a2f",
  "--sand": "#2e2b24",
  "--success": "#3f7d4c",
  "--background": "#16140f",
  "--foreground": "#edeae2",
  "--border": "#2e2b24",
} as CSSProperties;

const colors = [
  { name: "paper", token: "--paper", onToken: "--ink" },
  { name: "ink", token: "--ink", onToken: "--paper" },
  { name: "ink-soft", token: "--ink-soft", onToken: "--paper" },
  { name: "indigo", token: "--indigo", onToken: "--paper" },
  { name: "indigo-deep", token: "--indigo-deep", onToken: "--paper" },
  { name: "hanko", token: "--hanko", onToken: "--paper" },
  { name: "error", token: "--error", onToken: "--paper" },
  { name: "sand", token: "--sand", onToken: "--ink" },
  { name: "success", token: "--success", onToken: "--paper" },
  { name: "background", token: "--background", onToken: "--foreground" },
  { name: "foreground", token: "--foreground", onToken: "--background" },
  { name: "border", token: "--border", onToken: "--ink" },
] as const;

const typeScale = [
  { label: "14", latin: "text-14", japanese: "text-jp-14" },
  { label: "16", latin: "text-16", japanese: "text-jp-16" },
  { label: "18", latin: "text-18", japanese: "text-jp-18" },
  { label: "24", latin: "text-24", japanese: "text-jp-24" },
  { label: "32", latin: "text-32", japanese: "text-jp-32" },
  { label: "48", latin: "text-48", japanese: "text-jp-48" },
] as const;

function ColorSwatch({
  name,
  token,
  onToken,
}: {
  name: string;
  token: string;
  onToken: string;
}) {
  return (
    <div
      className="flex min-h-20 flex-col justify-between rounded border p-3"
      style={{
        backgroundColor: `var(${token})`,
        borderColor: "var(--border)",
        color: `var(${onToken})`,
      }}
    >
      <span className="font-sans text-14 font-medium">{name}</span>
      <span className="font-sans text-14 opacity-80">{token}</span>
    </div>
  );
}

function ModePanel({
  mode,
  tokens,
}: {
  mode: "light" | "dark";
  tokens: CSSProperties;
}) {
  return (
    <div
      className="rounded border p-4"
      style={{
        ...tokens,
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
        borderColor: "var(--border)",
      }}
    >
      <h3 className="mb-4 font-display text-18 font-semibold">
        {mode === "light" ? "Light mode" : "Dark mode"}
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {colors.map((color) => (
          <ColorSwatch key={`${mode}-${color.name}`} {...color} />
        ))}
      </div>
    </div>
  );
}

export default function StyleGuidePage() {
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-32 font-semibold text-ink">
              Sakura Sensei Style Guide
            </h1>
            <p className="mt-2 max-w-reading font-sans text-16 text-ink-soft">
              Phase 0 design system sanity check. Delete or auth-gate this route
              before launch. Excluded from sitemap and set to noindex.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <section className="mb-12">
          <h2 className="mb-6 font-display text-24 font-semibold text-ink">
            Color tokens
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <ModePanel mode="light" tokens={lightTokens} />
            <ModePanel mode="dark" tokens={darkTokens} />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 font-display text-24 font-semibold text-ink">
            Type scale — Latin (Inter)
          </h2>
          <div className="space-y-4 rounded border border-border bg-paper p-6">
            {typeScale.map((tier) => (
              <div
                key={tier.label}
                className="flex flex-col gap-1 border-b border-border pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-12 shrink-0 font-sans text-14 text-ink-soft">
                  {tier.label}px
                </span>
                <p className={`font-sans ${tier.latin} text-ink`}>
                  The quick brown fox learns Japanese.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 font-display text-24 font-semibold text-ink">
            Type scale — Japanese (Noto Sans JP, ~12% larger)
          </h2>
          <div className="space-y-4 rounded border border-border bg-paper p-6">
            {typeScale.map((tier) => (
              <div
                key={tier.label}
                className="flex flex-col gap-1 border-b border-border pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-12 shrink-0 font-sans text-14 text-ink-soft">
                  jp-{tier.label}
                </span>
                <p className={`font-japanese ${tier.japanese} text-ink`} lang="ja">
                  桜先生で日本語を学ぶ
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 font-display text-24 font-semibold text-ink">
            Hanko stamp
          </h2>
          <div className="rounded border border-border bg-paper p-6">
            <HankoDemo />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 font-display text-24 font-semibold text-ink">
            UI primitives
          </h2>
          <div className="rounded border border-border bg-paper p-6">
            <UiPrimitives />
          </div>
        </section>

        <section>
          <h2 className="mb-6 font-display text-24 font-semibold text-ink">
            Display type (Fraunces, h1/h2 only)
          </h2>
          <div className="space-y-6 rounded border border-border bg-paper p-6">
            <h1 className="font-display text-48 font-semibold text-ink">
              桜先生 Sakura Sensei
            </h1>
            <h2 className="font-display text-32 font-semibold text-indigo">
              Learn Japanese at your own pace
            </h2>
            <p className="max-w-reading font-sans text-16 text-ink-soft">
              Body copy uses Inter at 16px with a reading column capped at 850px.
              Japanese inline text uses{" "}
              <span className="font-japanese text-jp-16" lang="ja">
                日本語
              </span>{" "}
              from Noto Sans JP, never system CJK fallback.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

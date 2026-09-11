import Link from "next/link";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tools = [
  {
    name: "Dashboard",
    href: "/dashboard",
    description: "Due cards, streak, and recent study activity.",
  },
  {
    name: "Flashcards",
    href: "/tools/flashcards",
    description: "Spaced repetition review for vocabulary and kanji.",
  },
  {
    name: "Quiz",
    href: "/tools/quiz",
    description: "Test your knowledge with multiple-choice drills.",
  },
  {
    name: "Kana trainer",
    href: "/tools/kana-trainer",
    description: "Practice hiragana and katakana recognition and recall.",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-display text-32 font-semibold text-ink">Tools</h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        Study tools with a focused, distraction-free interface.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.href}>
            <Link href={tool.href} className="block h-full">
              <Card className="h-full transition-colors hover:border-indigo/30">
                <CardHeader>
                  <CardTitle>{tool.name}</CardTitle>
                  <CardDescription>{tool.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

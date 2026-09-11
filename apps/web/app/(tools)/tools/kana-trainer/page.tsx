import type { Metadata } from "next";

import { KanaTrainer } from "@/components/kana-trainer/KanaTrainer";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kana Trainer | Sakura Sensei",
  description:
    "Practice hiragana and katakana recognition and recall with scoped drills and instant feedback.",
  path: "/tools/kana-trainer",
});

export default function KanaTrainerPage() {
  return <KanaTrainer />;
}

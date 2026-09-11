import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function KanaLegacyPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="font-display text-32 font-semibold text-ink">
        Kana trainer
      </h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        The kana trainer has moved to a dedicated drill page.
      </p>
      <Button className="mt-6" asChild>
        <Link href="/tools/kana-trainer">Open kana trainer</Link>
      </Button>
    </div>
  );
}

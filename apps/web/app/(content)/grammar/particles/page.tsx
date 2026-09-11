import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { GrammarEntryList } from "@/components/grammar/GrammarEntryList";
import { categoryBreadcrumbs } from "@/lib/content";
import { getGrammarByCategory } from "@/lib/grammar";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Japanese Particles — は, が, を, に, で",
  description:
    "Particle grammar explained with examples: は (wa), が (ga), を (o), に (ni), で (de), and more.",
  path: "/grammar/particles",
});

export default function ParticlesPage() {
  const particles = getGrammarByCategory("particles");

  return (
    <div>
      <Breadcrumbs
        segments={categoryBreadcrumbs(
          "Grammar",
          "/grammar",
          "Particles",
          "/grammar/particles",
        )}
      />

      <header>
        <h1 className="font-display text-32 font-semibold text-ink">
          Particles
        </h1>
        <p className="mt-3 max-w-reading font-sans text-16 text-ink-soft">
          <Ja>は</Ja>, <Ja>が</Ja>, <Ja>を</Ja>, <Ja>に</Ja>, <Ja>で</Ja>, and
          more — when to use each particle with real examples. Start with{" "}
          <Link href="/grammar/wa-vs-ga" className="text-indigo hover:underline">
            は vs が
          </Link>{" "}
          if you are unsure which to pick.
        </p>
      </header>

      <div className="mt-8">
        <GrammarEntryList entries={particles} />
      </div>
    </div>
  );
}

function Ja({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-japanese text-jp-16" lang="ja">
      {children}
    </span>
  );
}

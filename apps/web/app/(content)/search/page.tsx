import { SectionPage } from "@/components/content/section-page";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SearchPage() {
  return (
    <article>
      <h1 className="font-display text-32 font-semibold text-ink">Search</h1>
      <p className="mt-3 font-sans text-16 text-ink-soft">
        Look up words, kanji, and grammar points.
      </p>
      <form className="mt-8 space-y-2" action="/dictionary" method="get">
        <Label htmlFor="q">Search term</Label>
        <Input
          id="q"
          name="q"
          type="search"
          placeholder="例: ありがとう or arigatou"
          autoComplete="off"
        />
      </form>
    </article>
  );
}

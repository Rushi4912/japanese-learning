interface SectionPageProps {
  title: string;
  description: string;
}

export function SectionPage({ title, description }: SectionPageProps) {
  return (
    <article>
      <h1 className="font-display text-32 font-semibold text-ink">{title}</h1>
      <p className="mt-4 max-w-reading font-sans text-16 text-ink-soft">
        {description}
      </p>
    </article>
  );
}

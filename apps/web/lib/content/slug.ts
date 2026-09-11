/**
 * Romaji → kebab-case slug for dictionary/kanji URLs.
 * Collision-safe: appends -2, -3, … when the base slug is already taken.
 */

export function romajiToSlugBase(romaji: string): string {
  return romaji
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function assignCollisionSafeSlug(
  base: string,
  used: Set<string>,
): string {
  const normalized = romajiToSlugBase(base);
  if (!normalized) {
    throw new Error(`Cannot derive slug from empty base: "${base}"`);
  }

  let slug = normalized;
  let suffix = 2;

  while (used.has(slug)) {
    slug = `${normalized}-${suffix}`;
    suffix += 1;
  }

  used.add(slug);
  return slug;
}

export function assignSlugs<T extends { slugBase?: string; readingRomaji: string }>(
  entries: T[],
): Array<T & { slug: string }> {
  const used = new Set<string>();

  return entries.map((entry) => {
    const base = entry.slugBase ?? entry.readingRomaji;
    const slug = assignCollisionSafeSlug(base, used);
    return { ...entry, slug };
  });
}

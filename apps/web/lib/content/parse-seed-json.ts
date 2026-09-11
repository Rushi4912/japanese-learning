import { readFileSync } from "node:fs";

/**
 * Parse JSON seed files that may include line comments (e.g. // TODO_VERIFY).
 * Standard JSON.parse rejects comments; seed authors use them for review flags.
 */
export function parseSeedJson<T>(filePath: string): T {
  const raw = readFileSync(filePath, "utf8");
  const withoutComments = raw.replace(/^\s*\/\/.*$/gm, "");
  return JSON.parse(withoutComments) as T;
}

/** Log entries whose source file had a TODO_VERIFY comment on the preceding line. */
export function collectVerifyWarnings(
  raw: string,
  entries: { word?: string; character?: string }[],
): string[] {
  const lines = raw.split("\n");
  const warnings: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.includes("TODO_VERIFY")) continue;

    const nextLine = lines[i + 1] ?? "";
    const wordMatch = nextLine.match(/"word":\s*"([^"]+)"/);
    const charMatch = nextLine.match(/"character":\s*"([^"]+)"/);
    const label = wordMatch?.[1] ?? charMatch?.[1] ?? `line ${i + 2}`;
    warnings.push(`${label}: ${line.trim()}`);
  }

  return warnings;
}

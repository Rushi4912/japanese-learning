/** Recursively remove undefined, null, and empty strings from schema objects. */
export function compact<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .map((item) => compact(item))
      .filter((item) => item !== undefined && item !== null && item !== "") as T;
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, v]) => v !== undefined && v !== null && v !== "")
        .map(([k, v]) => [k, compact(v)]),
    ) as T;
  }

  return value;
}

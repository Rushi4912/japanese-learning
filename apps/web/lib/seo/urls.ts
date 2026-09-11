import { BASE_URL } from "./constants";

export function normalizePath(path: string): string {
  if (!path.startsWith("/")) {
    return `/${path}`;
  }
  return path;
}

export function absoluteUrl(path: string): string {
  const normalized = normalizePath(path);
  return `${BASE_URL}${normalized === "/" ? "" : normalized}`;
}

export function absoluteAssetUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  return absoluteUrl(url);
}

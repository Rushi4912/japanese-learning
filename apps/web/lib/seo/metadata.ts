import type { Metadata } from "next";

import { BASE_URL, SITE_NAME } from "./constants";
import { absoluteAssetUrl, absoluteUrl } from "./urls";
import type { BuildMetadataParams } from "./types";

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  noIndex = false,
  ogType = "website",
}: BuildMetadataParams): Metadata {
  const canonical = absoluteUrl(path);

  const openGraph = {
    title,
    description,
    url: canonical,
    siteName: SITE_NAME,
    type: ogType,
    ...(ogImage && {
      images: [{ url: absoluteAssetUrl(ogImage), alt: title }],
    }),
  };

  const twitter = {
    card: ogImage ? "summary_large_image" : "summary",
    title,
    description,
    ...(ogImage && {
      images: [absoluteAssetUrl(ogImage)],
    }),
  };

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph,
    twitter,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    metadataBase: new URL(BASE_URL),
  };
}

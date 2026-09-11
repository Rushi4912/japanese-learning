export const SITE_NAME = "Sakura Sensei";

export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sakurasensei.com";

export const ORGANIZATION = {
  "@type": "Organization" as const,
  name: SITE_NAME,
  url: BASE_URL,
};

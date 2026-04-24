import { env } from "@/config/env";

export const siteConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  description:
    "Production-minded reusable frontend starter framework for Next.js App Router projects.",
  url: env.NEXT_PUBLIC_APP_URL,
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/og-image.png`,
  locale: "en",
} as const;

export type SiteConfig = typeof siteConfig;

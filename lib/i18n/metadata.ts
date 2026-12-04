import type { Metadata } from "next";
import { locales, localePath, localeMeta, type Locale, type MarketingPage } from "./config";

/** Title, description and hreflang alternates for a localized marketing page. */
export function pageMetadata(
  locale: Locale,
  page: MarketingPage,
  title: string,
  description: string,
): Metadata {
  return {
    title: page === "" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: localePath(locale, page),
      languages: Object.fromEntries(locales.map((l) => [l, localePath(l, page)])),
    },
    openGraph: { title, description, locale: localeMeta[locale].intl.replace("-", "_"), type: "website" },
  };
}

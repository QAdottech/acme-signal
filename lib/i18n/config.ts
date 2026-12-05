export const locales = ["en", "sv", "pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { label: string; nativeName: string; intl: string; currency: "USD" | "SEK" | "PLN" }
> = {
  en: { label: "English", nativeName: "English", intl: "en-US", currency: "USD" },
  sv: { label: "Swedish", nativeName: "Svenska", intl: "sv-SE", currency: "SEK" },
  pl: { label: "Polish", nativeName: "Polski", intl: "pl-PL", currency: "PLN" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Marketing pages, relative to the locale root ("" is the home page). */
export const marketingPages = [
  "",
  "features",
  "pricing",
  "customers",
  "security",
  "about",
  "careers",
  "contact",
] as const;
export type MarketingPage = (typeof marketingPages)[number];

export function localePath(locale: Locale, page: MarketingPage | string = ""): string {
  return page ? `/${locale}/${page}` : `/${locale}`;
}

/** Is this pathname one of the public, localized marketing pages? */
export function isMarketingPath(pathname: string): boolean {
  const [, first] = pathname.split("/");
  return isLocale(first);
}

/** Swap the locale of a marketing pathname, keeping the page. */
export function switchLocalePath(pathname: string, next: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (isLocale(parts[0])) parts.shift();
  return `/${[next, ...parts].join("/")}`;
}

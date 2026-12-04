import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import { en } from "./dictionaries/en";
import { sv } from "./dictionaries/sv";
import { pl } from "./dictionaries/pl";

const dictionaries: Record<Locale, Dictionary> = { en, sv, pl };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
export * from "./config";
export * from "./format";

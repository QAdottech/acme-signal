import { localeMeta, type Locale } from "./config";

/** Replace {name} placeholders. Unknown placeholders are left untouched. */
export function format(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** Pick a plural form with the locale's CLDR rules (Polish has one/few/many/other). */
export function plural(locale: Locale, count: number, forms: PluralForms): string {
  const { intl } = localeMeta[locale];
  const rule = new Intl.PluralRules(intl).select(count);
  return format(forms[rule] ?? forms.other, { count: new Intl.NumberFormat(intl).format(count) });
}

export function formatPrice(locale: Locale, amount: number): string {
  const { intl, currency } = localeMeta[locale];
  return new Intl.NumberFormat(intl, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

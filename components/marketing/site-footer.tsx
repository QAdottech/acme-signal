import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import { format, type Dictionary } from "@/lib/i18n";

export function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const product = [
    { href: localePath(locale, "features"), label: t.nav.features },
    { href: localePath(locale, "pricing"), label: t.nav.pricing },
    { href: localePath(locale, "customers"), label: t.nav.customers },
    { href: localePath(locale, "security"), label: t.nav.security },
  ];
  const company = [
    { href: localePath(locale, "about"), label: t.nav.about },
    { href: localePath(locale, "careers"), label: t.nav.careers },
    { href: localePath(locale, "contact"), label: t.nav.contact },
  ];
  const legal = [
    { href: localePath(locale, "security"), label: t.footer.privacy },
    { href: localePath(locale, "contact"), label: t.footer.terms },
  ];
  const col = (title: string, links: { href: string; label: string }[]) => (
    <div>
      <h2 className="text-[13px] font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-[13px] text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold">{t.site.name}</p>
          <p className="mt-2 max-w-xs text-[13px] text-muted-foreground">{t.site.tagline}</p>
        </div>
        {col(t.footer.product, product)}
        {col(t.footer.company, company)}
        {col(t.footer.legal, legal)}
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-6 py-4 text-xs text-muted-foreground">
          {format(t.footer.copyright, { year: new Date().getUTCFullYear() })}
        </p>
      </div>
    </footer>
  );
}

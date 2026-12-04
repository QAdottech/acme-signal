import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";

export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    { href: localePath(locale, "features"), label: t.nav.features },
    { href: localePath(locale, "pricing"), label: t.nav.pricing },
    { href: localePath(locale, "customers"), label: t.nav.customers },
    { href: localePath(locale, "security"), label: t.nav.security },
    { href: localePath(locale, "about"), label: t.nav.about },
  ];
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
        <Link href={localePath(locale)} className="flex shrink-0 items-center">
          <Image
            src="/logos/acme-full-logo.png"
            alt={t.site.name}
            width={140}
            height={40}
            className="dark:invert"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={t.nav.language} />
          <Link
            href="/login"
            className="hidden h-8 items-center rounded-md border border-input bg-background px-3 text-[13px] font-medium shadow-sm transition-colors hover:bg-accent sm:inline-flex"
          >
            {t.nav.login}
          </Link>
          <Link
            href="/login"
            className="hidden h-8 items-center rounded-md bg-primary px-3 text-[13px] font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90 sm:inline-flex"
          >
            {t.nav.getStarted}
          </Link>
          <details className="relative md:hidden">
            <summary
              aria-label={t.nav.openMenu}
              className="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md border border-input hover:bg-accent [&::-webkit-details-marker]:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden />
            </summary>
            <div className="absolute right-0 z-50 mt-1 w-56 rounded-md border bg-popover p-1 shadow-md">
              {[...links, { href: localePath(locale, "contact"), label: t.nav.contact }].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded px-3 py-2 text-sm hover:bg-accent">
                  {l.label}
                </Link>
              ))}
              <Link href="/login" className="block rounded px-3 py-2 text-sm font-medium hover:bg-accent">
                {t.nav.login}
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

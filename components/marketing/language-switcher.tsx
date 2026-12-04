"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { locales, localeMeta, switchLocalePath, type Locale } from "@/lib/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <details className="group relative">
      <summary
        aria-label={label}
        className="flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-md border border-input bg-background px-2.5 text-[13px] font-medium shadow-sm transition-colors hover:bg-accent [&::-webkit-details-marker]:hidden"
      >
        <Globe className="h-3.5 w-3.5" aria-hidden />
        <span>{locale.toUpperCase()}</span>
      </summary>
      <ul className="absolute right-0 z-50 mt-1 w-40 overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={switchLocalePath(pathname, l)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              className={`block rounded px-2.5 py-1.5 text-[13px] hover:bg-accent ${
                l === locale ? "font-semibold" : ""
              }`}
            >
              {localeMeta[l].nativeName}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

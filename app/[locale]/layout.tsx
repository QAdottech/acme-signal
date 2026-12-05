import { notFound } from "next/navigation";
import { HtmlLang } from "@/components/marketing/html-lang";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const { locale } = params;
  const t = getDictionary(locale);
  return (
    <div lang={locale} className="flex min-h-screen flex-col bg-background text-foreground">
      <HtmlLang locale={locale} />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        {t.nav.skipToContent}
      </a>
      <SiteHeader locale={locale} t={t} />
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={locale} t={t} />
    </div>
  );
}

import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBanner, PageHero } from "@/components/marketing/sections";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).features;
  return pageMetadata(params.locale, "features", t.metaTitle, t.metaDescription);
}

export default function FeaturesPage({ params: { locale } }: Props) {
  const t = getDictionary(locale);
  const f = t.features;
  return (
    <>
      <PageHero title={f.title} subtitle={f.subtitle} />
      <div className="mx-auto max-w-6xl divide-y px-6">
        {f.sections.map((s, i) => (
          <section key={s.title} className="grid items-center gap-8 py-14 md:grid-cols-2 md:gap-16">
            <div className={i % 2 ? "md:order-2" : undefined}>
              <h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2>
              <p className="mt-3 text-muted-foreground">{s.body}</p>
            </div>
            <ul className="space-y-3 rounded-lg border bg-card p-6 shadow-sm">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBanner title={f.ctaTitle} body={f.ctaBody} href="/login" label={t.nav.getStarted} />
    </>
  );
}

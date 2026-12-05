import type { Metadata } from "next";
import { PageHero, Section } from "@/components/marketing/sections";
import { getDictionary, plural, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).customers;
  return pageMetadata(params.locale, "customers", t.metaTitle, t.metaDescription);
}

const TEAM_COUNT = 2500;

export default function CustomersPage({ params: { locale } }: Props) {
  const c = getDictionary(locale).customers;
  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle}>
        <p className="text-sm font-medium text-muted-foreground">{plural(locale, TEAM_COUNT, c.teamsCount)}</p>
      </PageHero>
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {c.stories.map((s) => (
            <article key={s.company} className="flex flex-col rounded-xl border bg-card p-8 shadow-sm">
              <header>
                <h2 className="font-semibold">{s.company}</h2>
                <p className="text-xs text-muted-foreground">{s.industry}</p>
              </header>
              <blockquote className="mt-5 flex-1 text-sm leading-relaxed">“{s.quote}”</blockquote>
              <p className="mt-4 text-xs text-muted-foreground">{s.person}</p>
              <footer className="mt-6 border-t pt-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{c.resultLabel}</p>
                <p className="mt-1">
                  <span className="text-3xl font-semibold tracking-tight">{s.result}</span>{" "}
                  <span className="text-sm text-muted-foreground">{s.resultText}</span>
                </p>
              </footer>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

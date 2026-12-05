import type { Metadata } from "next";
import { Card, PageHero, Section } from "@/components/marketing/sections";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).careers;
  return pageMetadata(params.locale, "careers", t.metaTitle, t.metaDescription);
}

export default function CareersPage({ params: { locale } }: Props) {
  const c = getDictionary(locale).careers;
  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} />
      <Section title={c.perksTitle}>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.perks.map((p) => (
            <Card key={p.title} title={p.title}>
              {p.body}
            </Card>
          ))}
        </div>
      </Section>
      <Section title={c.rolesTitle} muted>
        <ul className="divide-y rounded-lg border bg-card">
          {c.roles.map((r) => (
            <li key={r.title} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold">{r.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {r.location} · {r.type}
                </p>
              </div>
              <a
                href={`mailto:jobs@acme-signal.example?subject=${encodeURIComponent(r.title)}`}
                className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-[13px] font-medium shadow-sm hover:bg-accent"
              >
                {c.apply}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">{c.noRole}</p>
      </Section>
    </>
  );
}

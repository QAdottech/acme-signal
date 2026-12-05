import type { Metadata } from "next";
import { ButtonLink, Card, PageHero, Section } from "@/components/marketing/sections";
import { format, formatDate, getDictionary, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).security;
  return pageMetadata(params.locale, "security", t.metaTitle, t.metaDescription);
}

const NEXT_AUDIT = new Date(Date.UTC(2027, 2, 15));

export default function SecurityPage({ params: { locale } }: Props) {
  const s = getDictionary(locale).security;
  return (
    <>
      <PageHero title={s.title} subtitle={s.subtitle} />
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((item) => (
            <Card key={item.title} title={item.title}>
              {item.body}
            </Card>
          ))}
        </div>
      </Section>
      <Section muted>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>{s.lastReview}</p>
            <p>{format(s.nextAudit, { date: formatDate(locale, NEXT_AUDIT) })}</p>
          </div>
          <ButtonLink href={localePath(locale, "contact")}>{s.reportCta}</ButtonLink>
        </div>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { Card, PageHero, Section } from "@/components/marketing/sections";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).about;
  return pageMetadata(params.locale, "about", t.metaTitle, t.metaDescription);
}

export default function AboutPage({ params: { locale } }: Props) {
  const a = getDictionary(locale).about;
  return (
    <>
      <PageHero title={a.title} subtitle={a.subtitle} />
      <Section title={a.missionTitle}>
        <p className="max-w-3xl text-xl leading-relaxed">{a.mission}</p>
      </Section>
      <Section title={a.valuesTitle} muted>
        <div className="grid gap-4 md:grid-cols-3">
          {a.values.map((v) => (
            <Card key={v.title} title={v.title}>
              {v.body}
            </Card>
          ))}
        </div>
      </Section>
      <Section title={a.timelineTitle}>
        <ol className="space-y-8 border-l pl-8">
          {a.timeline.map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -left-[2.45rem] top-1 h-3 w-3 rounded-full border-2 border-background bg-primary" />
              <p className="text-sm font-semibold text-muted-foreground">{item.year}</p>
              <h3 className="mt-1 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

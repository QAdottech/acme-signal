import type { Metadata } from "next";
import { PageHero, Section } from "@/components/marketing/sections";
import { getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).contact;
  return pageMetadata(params.locale, "contact", t.metaTitle, t.metaDescription);
}

export default function ContactPage({ params: { locale } }: Props) {
  const c = getDictionary(locale).contact;
  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} />
      <Section>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.channels.map((ch) => (
            <div key={ch.title} className="rounded-lg border bg-card p-6 shadow-sm">
              <h2 className="font-semibold">{ch.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{ch.body}</p>
              <a href={ch.href} className="mt-4 inline-block text-sm font-medium text-link hover:underline">
                {ch.value}
              </a>
            </div>
          ))}
        </div>
      </Section>
      <Section title={c.officeTitle} muted>
        <address className="not-italic">
          <p>{c.office}</p>
          <p className="mt-1 text-sm text-muted-foreground">{c.hours}</p>
        </address>
      </Section>
    </>
  );
}

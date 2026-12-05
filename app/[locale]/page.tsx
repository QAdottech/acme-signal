import type { Metadata } from "next";
import { ButtonLink, Card, CtaBanner, PageHero, Section } from "@/components/marketing/sections";
import { getDictionary, localePath, plural, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).home;
  return pageMetadata(params.locale, "", t.metaTitle, t.metaDescription);
}

const TEAM_COUNT = 3403;

export default function HomePage({ params: { locale } }: Props) {
  const t = getDictionary(locale);
  const h = t.home;
  return (
    <>
      <PageHero eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle}>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/login">{h.primaryCta}</ButtonLink>
          <ButtonLink href={localePath(locale, "features")} variant="secondary">
            {h.secondaryCta}
          </ButtonLink>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{h.note}</p>
      </PageHero>

      <Section muted>
        <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
          {plural(locale, TEAM_COUNT, h.trustedBy)}
        </p>
        <dl className="grid gap-6 text-center sm:grid-cols-3">
          {h.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight">{s.value}</dd>
              <p className="mt-1 text-sm text-muted-foreground" aria-hidden>
                {s.label}
              </p>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={h.featuresTitle} subtitle={h.featuresSubtitle}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {h.features.map((f) => (
            <Card key={f.title} title={f.title}>
              {f.body}
            </Card>
          ))}
        </div>
      </Section>

      <Section title={h.stepsTitle} muted>
        <ol className="grid gap-8 md:grid-cols-3">
          {h.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="text-balance text-xl font-medium leading-relaxed md:text-2xl">
            “{h.testimonial.quote}”
          </blockquote>
          <figcaption className="mt-5 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{h.testimonial.name}</span> · {h.testimonial.role}
          </figcaption>
        </figure>
      </Section>

      <CtaBanner title={h.ctaTitle} body={h.ctaBody} href="/login" label={t.nav.getStarted} />
    </>
  );
}

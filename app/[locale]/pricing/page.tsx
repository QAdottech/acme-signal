import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ButtonLink, PageHero, Section } from "@/components/marketing/sections";
import { formatPrice, getDictionary, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props): Metadata {
  const t = getDictionary(params.locale).pricing;
  return pageMetadata(params.locale, "pricing", t.metaTitle, t.metaDescription);
}

/** Monthly price per user, in each locale's currency. */
const PRICES: Record<Locale, Record<"team" | "business", number>> = {
  en: { team: 12, business: 29 },
  sv: { team: 129, business: 319 },
  pl: { team: 49, business: 119 },
};

export default function PricingPage({ params: { locale } }: Props) {
  const p = getDictionary(locale).pricing;
  return (
    <>
      <PageHero title={p.title} subtitle={p.subtitle} />
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {p.plans.map((plan) => {
            const popular = plan.id === "team";
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-xl border bg-card p-8 shadow-sm ${
                  popular ? "border-primary ring-1 ring-primary" : ""
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
                    {p.mostPopular}
                  </span>
                )}
                <h2 className="text-lg font-semibold">{plan.name}</h2>
                <p className="mt-1 min-h-[2.75rem] text-sm text-muted-foreground">{plan.description}</p>
                <p className="mt-6">
                  <span className="text-4xl font-semibold tracking-tight">
                    {plan.id === "starter" ? p.free : formatPrice(locale, PRICES[locale][plan.id])}
                  </span>
                  {plan.id !== "starter" && (
                    <span className="ml-1.5 text-sm text-muted-foreground">{p.perUserMonth}</span>
                  )}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink href="/login" variant={popular ? "primary" : "secondary"}>
                    {plan.cta}
                  </ButtonLink>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">{p.billingNote}</p>
      </Section>
      <Section title={p.faqTitle} muted>
        <dl className="grid gap-8 md:grid-cols-2">
          {p.faq.map((item) => (
            <div key={item.q}>
              <dt className="font-semibold">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}

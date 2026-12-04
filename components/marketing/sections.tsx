import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b bg-gradient-to-b from-muted/50 to-background">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center md:py-24">
        {eyebrow && (
          <p className="mb-4 inline-block rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted-foreground">{subtitle}</p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function Section({
  title,
  subtitle,
  children,
  muted,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <section className={muted ? "border-y bg-muted/30" : undefined}>
      <div className="mx-auto max-w-6xl px-6 py-16">
        {title && (
          <div className="mb-10 max-w-2xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
            {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:opacity-90"
      : "border border-input bg-background hover:bg-accent";
  return (
    <Link
      href={href}
      className={`inline-flex h-10 items-center justify-center rounded-md px-5 text-sm font-medium shadow-sm transition ${styles}`}
    >
      {children}
    </Link>
  );
}

export function CtaBanner({
  title,
  body,
  href,
  label,
}: {
  title: string;
  body: string;
  href: string;
  label: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-xl bg-primary px-8 py-14 text-center text-primary-foreground">
        <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">{body}</p>
        <Link
          href={href}
          className="mt-8 inline-flex h-10 items-center rounded-md bg-background px-5 text-sm font-medium text-foreground shadow-sm hover:opacity-90"
        >
          {label}
        </Link>
      </div>
    </section>
  );
}

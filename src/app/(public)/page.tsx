import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage(): React.JSX.Element {
  return (
    <section className="container grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          Master Frontend Starter Framework v1
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          A reusable layout system for future apps, dashboards, and portals.
        </h1>
        <p className="max-w-2xl text-base leading-8 text-muted-foreground">
          The public surface is intentionally neutral and modular. It can become a
          marketing site, product homepage, entry dashboard, or simple landing layer
          without needing a visual reset.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View Dashboard Shell
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-border bg-card px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
          >
            Learn About The Framework
          </Link>
        </div>
      </div>
      <div className="grid gap-4">
        {[
          "Public layout and footer for neutral project entry points",
          "Auth layout ready for login, onboarding, and recovery screens",
          "Dashboard shell with sidebar, topbar, breadcrumb, and mobile navigation",
        ].map((item) => (
          <div
            key={item}
            className="rounded-[1.75rem] border border-border bg-card/90 p-6 shadow-sm"
          >
            <p className="text-sm leading-7 text-muted-foreground">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  ArrowUpRight,
  CirclePlay,
  Globe,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

import {
  type LandingFooterProps,
} from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";
import { cn } from "@/lib/utils";

const FOOTER_LINK_GROUPS = [
  {
    title: "Product",
    links: [
      { label: "Savings groups", href: "#" },
      { label: "Loan tracking", href: "#" },
      { label: "Member activity", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Support", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
] as const;

const SOCIAL_LINKS = [
  { label: "Community stories", href: "#", icon: CirclePlay },
  { label: "Platform updates", href: "#", icon: Sparkles },
  { label: "Global reach", href: "#", icon: Globe },
] as const;

export default function LandingFooter({ dark, lang }: LandingFooterProps) {
  const copy = landingCopy(lang);
  const footerLinkGroups = [
    {
      title: copy.footer.product,
      links: [
        { label: copy.footer.savingsGroups, href: "#groups" },
        { label: copy.footer.loanTracking, href: "#pricing" },
        { label: copy.footer.memberActivity, href: "#features" },
      ],
    },
    {
      title: copy.footer.company,
      links: [
        { label: copy.footer.about, href: "#" },
        { label: copy.footer.support, href: "#" },
        { label: copy.footer.privacy, href: "#" },
      ],
    },
  ];
  const exploreLinks = [
    { label: copy.nav.features, href: "#features" },
    { label: copy.nav.how, href: "#how-it-works" },
    { label: copy.nav.groups, href: "#groups" },
    { label: copy.nav.pricing, href: "#pricing" },
  ];

  return (
    <footer
      className={cn(
        "relative overflow-hidden border-t border-border",
        dark ? "bg-[#050505]" : "bg-[#f4f7f6]",
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent" />
      <div className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-18 sm:px-6 lg:px-10">
        <div className="grid gap-6 rounded-[2rem] border border-border bg-background/70 p-6 backdrop-blur-xl md:grid-cols-[1.25fr_0.9fr] md:p-8 lg:p-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.ctaBadge}
              </span>
            </span>
            <h2 className="mt-5 max-w-xl font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.ctaTitle}
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.ctaSubtitle}
              </span>
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl bg-primary p-6 text-primary-foreground">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  <span key={lang.code} className="landing-fade-in">
                    {copy.footer.startToday}
                  </span>
                </p>
                <p className="mt-3 text-2xl font-bold tracking-tight">
                  <span key={lang.code} className="landing-fade-in">
                    {copy.footer.startTitle}
                  </span>
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <ArrowUpRight className="size-5" />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:opacity-90"
              >
                <span key={lang.code} className="landing-fade-in">
                  {copy.nav.getStarted}
                </span>
              </Link>
              <a
                href="mailto:hello@e-kimina.rw"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/8"
              >
                <span key={lang.code} className="landing-fade-in">
                  {copy.footer.contactSales}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-10 border-t border-border pt-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-1.5 font-heading text-xl font-extrabold tracking-[-0.03em] text-primary">
              <span className="h-1.75 w-1.75 shrink-0 rounded-full bg-accent" />
              E-Kimina
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.tagline}
              </span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.explore}
              </span>
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-primary">
                    <span key={lang.code} className="landing-fade-in">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerLinkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
                <span key={lang.code} className="landing-fade-in">
                  {group.title}
                </span>
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition hover:text-primary">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground/80">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.contact}
              </span>
            </h3>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground">
              <a
                href="mailto:hello@e-kimina.rw"
                className="flex items-start gap-3 transition hover:text-primary"
              >
                <Mail className="mt-0.5 size-4 shrink-0" />
                <span>hello@e-kimina.rw</span>
              </a>
              <a
                href="tel:+250788000000"
                className="flex items-start gap-3 transition hover:text-primary"
              >
                <Phone className="mt-0.5 size-4 shrink-0" />
                <span>+250 788 000 000</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>Kigali, Rwanda</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>(c) 2026 E-Kimina. Built for transparent community finance.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="transition hover:text-primary">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.terms}
              </span>
            </a>
            <a href="#" className="transition hover:text-primary">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.privacy}
              </span>
            </a>
            <a href="#" className="transition hover:text-primary">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.security}
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

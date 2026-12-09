import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  type LandingFooterProps,
} from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";
import { cn } from "@/lib/utils";

export default function LandingFooter({ dark, lang }: LandingFooterProps) {
  const copy = landingCopy(lang);
  const exploreLinks = [
    { label: copy.nav.how, href: "#how-it-works" },
    { label: copy.nav.faq, href: "#faq" },
  ];

  return (
    <footer
      className={cn(
        "relative overflow-hidden",
        dark ? "bg-footer" : "bg-footer-light",
      )}
    >
      <div className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-18 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-1.5 font-heading text-xl font-bold tracking-[-0.03em] text-primary">
              <span className="h-1.75 w-1.75 shrink-0 rounded-full bg-accent" />
              E-Kimina
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              <span key={lang.code} className="landing-fade-in">
                {copy.footer.tagline}
              </span>
            </p>

          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/80">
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

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/80">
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
        </div>
      </div>
    </footer>
  );
}

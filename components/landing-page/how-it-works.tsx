"use client";

import {
  Check,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

import type { HowItWorksProps } from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";
import { cn } from "@/lib/utils";

type Step = {
  number: string;
  title: string;
  description: string;
  highlight: string;
  icon: typeof Users;
};

const STEP_ICONS: Record<string, typeof Users> = {
  "01": Users,
  "02": Target,
  "03": Wallet,
  "04": TrendingUp,
  "05": Check,
};

function StepContent({
  step,
  Icon,
  align = "left",
}: {
  step: Step;
  Icon: typeof Users;
  align?: "left" | "right";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "right" && "items-end text-right",
      )}
    >
      {/* step number + title */}
      <div
        className={cn(
          "flex items-center gap-2",
          align === "right" && "flex-row-reverse",
        )}
      >
        <span className="hidden font-heading text-xs font-black tracking-[0.2em] text-primary/35 lg:block">
          {step.number}
        </span>
        <h3 className="font-heading text-xl font-bold leading-tight tracking-tight text-foreground">
          {step.title}
        </h3>
      </div>

      <p className="max-w-xs text-base leading-6 text-muted-foreground">
        {step.description}
      </p>

      {/* highlight chip */}
      <div className="inline-flex max-w-max items-center gap-2 rounded-xl border border-primary/15 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
        <Check className="size-3 shrink-0 text-primary" />
        {step.highlight}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function HowItWorks({ dark, lang }: HowItWorksProps) {
  const copy = landingCopy(lang);
  const steps: Step[] = copy.how.steps.map((step) => ({
    ...step,
    icon: STEP_ICONS[step.number] ?? Users,
  }));

  return (
    <section
      id="how-it-works"
      className={cn(
        "relative overflow-hidden",
        dark ? "bg-secondary-2" : "bg-background",
      )}
    >
      {/* Ambient blobs using brand tokens */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-120 w-120 rounded-full bg-primary/8 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-90 w-90 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
        {/* ── Section header ── */}
        <div className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {/* badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/20 px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                <span key={lang.code} className="landing-fade-in">
                  {copy.how.badge}
                </span>
              </span>
            </div>

            <h2 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              <span key={lang.code} className="landing-fade-in">
                {copy.how.headingA}{" "}
              </span>
              <span className="relative inline-block text-primary">
                <span key={`${lang.code}-b`} className="landing-fade-in">
                  {copy.how.headingB}
                </span>
                {/* Lime squiggle — pure SVG, no style prop */}
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 6 Q25 1 50 5 Q75 9 100 4 Q125 -1 150 5 Q175 9 200 4"
                    className="stroke-accent"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

        </div>

        {/* ── Alternating timeline steps ── */}
        <div className="mb-16 flex flex-col">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            const isLast = index === steps.length - 1;

            return (
              <div
                key={step.number}
                className={cn(
                  "group relative items-center gap-6 py-10",
                  "flex flex-col lg:grid lg:grid-cols-[1fr_72px_1fr]",
                  !isLast && "border-b border-dashed border-border",
                )}
              >
                {/* ── LEFT slot (desktop only) ── */}
                <div className="hidden lg:block">
                  {isEven && (
                    <StepContent step={step} Icon={Icon} align="left" />
                  )}
                </div>

                {/* ── Centre timeline node (desktop only) ── */}
                <div className="hidden flex-col items-center lg:flex">
                  {index > 0 && (
                    <div className="min-h-6 w-px flex-1 bg-primary/15" />
                  )}

                  {/* icon circle */}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary shadow-md transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-5 text-primary-foreground" />
                    {/* step number chip */}
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent font-heading text-[9px] font-black text-primary">
                      {step.number}
                    </span>
                  </div>

                  {!isLast && (
                    <div className="min-h-6 w-px flex-1 bg-primary/15" />
                  )}
                </div>

                {/* ── RIGHT slot (desktop only) ── */}
                <div className="hidden lg:block">
                  {!isEven && (
                    <StepContent step={step} Icon={Icon} align="right" />
                  )}
                </div>

                {/* ── Mobile layout ── */}
                <div className="flex w-full flex-col gap-3 lg:hidden">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary shadow-md">
                      <Icon className="size-4 text-primary-foreground" />
                    </div>
                    <span className="font-heading text-xs font-black uppercase tracking-widest text-primary/60">
                      <span key={lang.code} className="landing-fade-in">
                        Step {step.number}
                      </span>
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                    <span key={lang.code} className="landing-fade-in">
                      {step.title}
                    </span>
                  </h3>
                  <p className="text-base leading-6 text-muted-foreground">
                    <span key={lang.code} className="landing-fade-in">
                      {step.description}
                    </span>
                  </p>
                  <div className="inline-flex max-w-max items-center gap-2 rounded-xl border border-primary/15 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
                    <Check className="size-3 shrink-0" />
                    <span key={lang.code} className="landing-fade-in">
                      {step.highlight}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

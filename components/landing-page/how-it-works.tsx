"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { HowItWorksProps } from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";

export default function HowItWorks({ lang }: HowItWorksProps) {
  const copy = landingCopy(lang).how;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 overflow-hidden bg-dark-surface text-neutral-50"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <h2 id="how-it-works-heading" className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {copy.headingA}{" "}
            <span className="text-emerald-400">{copy.headingB}</span>
          </h2>
        </header>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-x-8 md:gap-y-0 lg:gap-x-12">
          {copy.steps.map((step, index) => (
            <li key={step.number} className="flex min-w-0 flex-col border-t border-white/15 pt-5 text-center md:row-span-5 md:grid md:grid-rows-subgrid">
              <div className="relative flex items-center justify-center">
                <span className="text-sm font-medium tabular-nums text-neutral-500">{step.number}</span>
                {index < copy.steps.length - 1 ? (
                  <ArrowRight aria-hidden className="absolute right-0 hidden size-4 text-neutral-500 md:block" strokeWidth={1.5} />
                ) : null}
              </div>

              <div className="flex h-44 items-center justify-center sm:h-48">
                <Image
                  src={`/Step-${Number(step.number)}.png`}
                  alt=""
                  width={144}
                  height={144}
                  sizes="144px"
                  className="size-36 object-contain"
                />
              </div>

              <h3 className="text-xl font-semibold leading-snug tracking-tight text-white lg:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-neutral-400 lg:text-base">
                {step.description}
              </p>
              <p className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-emerald-300 sm:text-sm">
                <Check aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
                {step.highlight}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

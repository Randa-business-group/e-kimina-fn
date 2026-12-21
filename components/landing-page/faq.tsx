"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import type { Language } from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";

export default function FrequentlyAskedQuestions({ lang }: { lang: Language }) {
  const copy = landingCopy(lang).faq;

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-t border-white/10 bg-footer text-neutral-50">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <header className="mb-10 sm:mb-16">
          <h2 id="faq-heading" className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {copy.heading}
          </h2>
        </header>

        <Accordion type="single" collapsible className="border-t border-white/15">
          {copy.items.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border-white/15">
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="group flex min-h-20 w-full items-center justify-between gap-6 py-6 text-left text-base font-medium leading-7 text-neutral-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400 data-[state=open]:text-white motion-reduce:transition-none sm:min-h-24 sm:py-7 sm:text-xl">
                  <span>{item.question}</span>
                  <span aria-hidden className="relative flex size-6 shrink-0 items-center justify-center text-neutral-400 group-hover:text-white group-data-[state=open]:text-white">
                    <Plus className="absolute size-5 group-data-[state=open]:hidden" strokeWidth={1.5} />
                    <Minus className="hidden size-5 group-data-[state=open]:block" strokeWidth={1.5} />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionContent className="max-w-3xl pb-7 pr-8 text-sm leading-7 text-neutral-400 sm:pb-8 sm:pr-12 sm:text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

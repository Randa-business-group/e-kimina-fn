import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Language } from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";

export default function CallToAction({ lang }: { lang: Language }) {
  const copy = landingCopy(lang).cta;

  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden bg-dark-surface">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <Image
          src="/how-image-1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-[60%_center]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-cta-overlay" />
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:gap-10">
          <div>
            <h2 id="cta-heading" className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">{copy.description}</p>
          </div>
          <Link
            href="/register"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {copy.button}
            <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

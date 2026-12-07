"use client";

import Image from "next/image";
import { Apple, Play } from "lucide-react";
import { useEffect, useState } from "react";

import type { HeroSectionProps } from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";
import { cn } from "@/lib/utils";

type HeroBackgroundSlide = {
  alt: string;
  animationClassName: string;
  src: string;
};

const HERO_BACKGROUND_SLIDES: HeroBackgroundSlide[] = [
  {
    src: "/how-image-1.jpg",
    alt: "Community savings meeting",
    animationClassName: "landing-slide-up",
  },
  {
    src: "/how-image-2.png",
    alt: "Mobile savings dashboard",
    animationClassName: "landing-slide-left",
  },
  {
    src: "/how-image-3.jpg",
    alt: "Members reviewing savings activity",
    animationClassName: "landing-slide-right",
  },
];

export default function HeroSection({ dark, lang }: HeroSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const copy = landingCopy(lang);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlideIndex((currentIndex) => (currentIndex + 1) % HERO_BACKGROUND_SLIDES.length);
    }, 4500);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const activeSlide = HERO_BACKGROUND_SLIDES[activeSlideIndex];

  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-6 lg:px-10 lg:pt-32">
      <div
        className={cn(
          "absolute inset-0",
          dark ? "bg-[#050505]" : "bg-[#0b1d17]",
        )}
      >
        <div
          key={activeSlide.src}
          className={cn("absolute inset-0", activeSlide.animationClassName)}
        >
          <Image
            src={activeSlide.src}
            alt={activeSlide.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(8,188,140,0.22),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(209,248,67,0.12),transparent_28%)]" />
        <div className="absolute inset-0 bg-linear-to-r from-black/30 via-black/40 to-black/25" />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-black/20" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl min-w-0 py-4 sm:py-8 lg:py-12">

          <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-[0.94] tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
            <span key={lang.code} className="landing-fade-in">
              {copy.hero.titleA}
            </span>
            <span key={`${lang.code}-b`} className="block text-[#08bc8c] landing-fade-in">
              {copy.hero.titleB}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/76 wrap-anywhere sm:text-lg">
            <span key={lang.code} className="landing-fade-in">
              {copy.hero.subtitle}
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-black shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:opacity-90"
            >
              <Apple size={20} />
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-black/55">
                  <span key={lang.code} className="landing-fade-in">
                    {copy.hero.appStoreTop}
                  </span>
                </div>
                <div className="text-sm font-bold">
                  <span key={lang.code} className="landing-fade-in">
                    {copy.hero.appStoreBottom}
                  </span>
                </div>
              </div>
            </a>

            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-2xl border border-white/18 bg-white/8 px-5 py-3 text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <Play size={20} />
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-white/60">
                  <span key={lang.code} className="landing-fade-in">
                    {copy.hero.playTop}
                  </span>
                </div>
                <div className="text-sm font-bold">
                  <span key={lang.code} className="landing-fade-in">
                    {copy.hero.playBottom}
                  </span>
                </div>
              </div>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {copy.hero.features.map((item) => (
              <span
                key={item}
                className="inline-flex rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm font-medium text-white/76 backdrop-blur-md"
              >
                <span key={lang.code} className="landing-fade-in">
                  {item}
                </span>
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2">
            {HERO_BACKGROUND_SLIDES.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                onClick={() => setActiveSlideIndex(index)}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  index === activeSlideIndex ? "w-10 bg-accent" : "w-2.5 bg-white/35 hover:bg-white/55",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ChevronDown, ChevronUp, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { LANGUAGES, type NavBarProps } from "@/components/landing-page/landing-page-data";
import { landingCopy } from "@/components/landing-page/landing-i18n";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function NavBar({ dark, setDark, lang, setLang }: NavBarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement | null>(null);
  const copy = landingCopy(lang);

  useEffect(() => {
    const closeLanguageMenu = (event: MouseEvent) => {
      if (
        languageRef.current &&
        event.target instanceof Node &&
        !languageRef.current.contains(event.target)
      ) {
        setLangOpen(false);
      }
    };

    document.addEventListener("mousedown", closeLanguageMenu);

    return () => {
      document.removeEventListener("mousedown", closeLanguageMenu);
    };
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-200 border-b border-border bg-background/80 backdrop-blur-[18px]">
      <div className="mx-auto flex h-17 w-full max-w-7xl items-center gap-8 px-5 sm:px-6 lg:px-10">
        <div className="flex items-center gap-1.5 whitespace-nowrap font-heading text-xl font-extrabold tracking-[-0.03em] text-primary">
          <span className="h-1.75 w-1.75 shrink-0 rounded-full bg-accent" />
          E-Kimina
        </div>

        <ul className="hidden flex-1 justify-center gap-7 md:flex">
          {[
            { label: copy.nav.features, href: "#features" },
            { label: copy.nav.how, href: "#how-it-works" },
            { label: copy.nav.groups, href: "#groups" },
            { label: copy.nav.pricing, href: "#pricing" },
          ].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <span key={lang.code} className="landing-fade-in">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2.5">
          <div className="relative" ref={languageRef}>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3.5 py-2 text-[0.78rem] font-medium text-foreground transition-colors hover:border-primary"
              onClick={() => setLangOpen((open) => !open)}
            >
              <span>{lang.code.toUpperCase()}</span>
              {langOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {langOpen ? (
              <div className="absolute right-0 top-[calc(100%+10px)] min-w-42.5 overflow-hidden rounded-2xl border border-border bg-secondary shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
                {LANGUAGES.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[0.84rem] text-foreground transition-colors hover:bg-primary/10 hover:text-primary",
                      lang.code === language.code && "bg-primary/10 font-medium text-primary",
                    )}
                    onClick={() => {
                      setLang(language);
                      setLangOpen(false);
                    }}
                  >
                    <span>{language.label}</span>
                    <span>{language.code.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:border-primary"
            onClick={() => setDark((value) => !value)}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link
            href="/login"
            className="rounded-full bg-primary px-4.5 py-2 text-[0.85rem] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <span key={lang.code} className="landing-fade-in">
              {copy.nav.getStarted}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

"use client";

import { useEffect, useState } from "react";

import HeroSection from "@/components/landing-page/hero-section";
import {
  LANGUAGES,
  LANDING_PAGE_CSS,
} from "@/components/landing-page/landing-page-data";
import LandingFooter from "@/components/landing-page/footer";
import NavBar from "@/components/landing-page/nav-bar";
import { cn } from "@/lib/utils";
import HowItWorks from "@/components/landing-page/how-it-works";
import FrequentlyAskedQuestions from "@/components/landing-page/faq";
import CallToAction from "@/components/landing-page/call-to-action";

const LANDING_THEME_STORAGE_KEY = "landing-theme";
const LANDING_LANGUAGE_STORAGE_KEY = "landing-language";

export default function Home() {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState(LANGUAGES[0]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(LANDING_THEME_STORAGE_KEY);

    if (!savedTheme) {
      return;
    }

    window.requestAnimationFrame(() => {
      setDark(savedTheme === "dark");
    });
  }, []);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(LANDING_LANGUAGE_STORAGE_KEY);

    if (!savedLanguage) {
      return;
    }

    const matchingLanguage = LANGUAGES.find((language) => language.code === savedLanguage);
    if (!matchingLanguage) {
      return;
    }

    window.requestAnimationFrame(() => {
      setLang(matchingLanguage);
    });
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      LANDING_THEME_STORAGE_KEY,
      dark ? "dark" : "light",
    );
  }, [dark]);

  useEffect(() => {
    window.localStorage.setItem(LANDING_LANGUAGE_STORAGE_KEY, lang.code);
  }, [lang]);

  return (
    <main className={cn("landing-page", dark && "dark")}>
      <style>{LANDING_PAGE_CSS}</style>
      <NavBar dark={dark} setDark={setDark} lang={lang} setLang={setLang} />
      <HeroSection dark={dark} lang={lang} />
      <HowItWorks dark={dark} lang={lang} />
      <FrequentlyAskedQuestions lang={lang} />
      <CallToAction lang={lang} />
      <LandingFooter dark={dark} lang={lang} />
    </main>
  );
}

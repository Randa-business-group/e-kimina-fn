import type { Dispatch, SetStateAction } from "react";

export type Language = {
  code: "en" | "rw";
  label: string;
};

export type LandingPageStateSetter<T> = Dispatch<SetStateAction<T>>;

export type NavBarProps = {
  dark: boolean;
  setDark: LandingPageStateSetter<boolean>;
  lang: Language;
  setLang: LandingPageStateSetter<Language>;
};

export type HeroSectionProps = {
  dark: boolean;
  lang: Language;
};

export type HowItWorksProps = {
  dark: boolean;
  lang: Language;
};

export type LandingFooterProps = {
  dark: boolean;
  lang: Language;
};

export const LANGUAGES: Language[] = [
  { code: "en", label: "English" },
  { code: "rw", label: "Kinyarwanda" },
];

export const LANDING_PAGE_CSS = `
.landing-page,
.landing-page *,
.landing-page *::before,
.landing-page *::after {
  box-sizing: border-box;
}

.landing-page {
  min-height: 100vh;
  background: var(--background);
  color: var(--foreground);
  position: relative;
  transition: background 0.35s, color 0.35s;
}

.landing-fade-in {
  animation: landingFadeIn 260ms ease-out both;
}

@keyframes landingFadeIn {
  from { opacity: 0; transform: translateY(2px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

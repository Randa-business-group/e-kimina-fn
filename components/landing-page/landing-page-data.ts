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

export const NAV_LINKS = ["Features", "How It Works", "Groups", "Pricing"] as const;

export const LANGUAGES: Language[] = [
  { code: "en", label: "English" },
  { code: "rw", label: "Kinyarwanda" },
];

export const LANDING_PAGE_CSS = `
:root {
  --landing-bg: #ffffff;
  --landing-surface: #ecf0ef;
  --landing-surface-2: #d8e8e3;
  --landing-text: #0f172a;
  --landing-text-muted: #64748b;
  --landing-primary: #005840;
  --landing-primary-soft: rgba(0, 88, 64, 0.1);
  --landing-accent: #d1f843;
  --landing-accent-soft: rgba(209, 248, 67, 0.2);
  --landing-border: rgba(0, 0, 0, 0.08);
}

.landing-page.dark {
  --landing-bg: #0d0d0d;
  --landing-surface: #181820;
  --landing-surface-2: #101012;
  --landing-text: #f2f2f2;
  --landing-text-muted: #7a7a8c;
  --landing-primary: #08bc8c;
  --landing-primary-soft: rgba(8, 188, 140, 0.14);
  --landing-accent: #d1f843;
  --landing-accent-soft: rgba(209, 248, 67, 0.12);
  --landing-border: rgba(255, 255, 255, 0.08);
}

.landing-page,
.landing-page *,
.landing-page *::before,
.landing-page *::after {
  box-sizing: border-box;
}

.landing-page {
  min-height: 100vh;
  background: var(--landing-bg);
  color: var(--landing-text);
  position: relative;
  transition: background 0.35s, color 0.35s;
  --background: var(--landing-bg);
  --foreground: var(--landing-text);
  --card: color-mix(in srgb, var(--landing-surface) 92%, transparent);
  --card-foreground: var(--landing-text);
  --popover: var(--landing-surface);
  --popover-foreground: var(--landing-text);
  --primary: var(--landing-primary);
  --primary-foreground: #ffffff;
  --secondary: var(--landing-surface);
  --secondary-foreground: var(--landing-text);
  --muted: var(--landing-surface-2);
  --muted-foreground: var(--landing-text-muted);
  --accent: var(--landing-accent);
  --accent-foreground: #162100;
  --border: var(--landing-border);
  --input: var(--landing-border);
  --ring: var(--landing-primary);
}

.landing-fade-in {
  animation: landingFadeIn 260ms ease-out both;
}

@keyframes landingFadeIn {
  from { opacity: 0; transform: translateY(2px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

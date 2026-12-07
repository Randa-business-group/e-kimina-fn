import type { Language } from "@/components/landing-page/landing-page-data";

type LangCode = Language["code"];

const dict = {
  en: {
    nav: {
      features: "Features",
      how: "How It Works",
      groups: "Groups",
      pricing: "Pricing",
      getStarted: "Get Started",
    },
    hero: {
      titleA: "Save together.",
      titleB: "Grow with clarity.",
      subtitle:
        "Build group savings around visible records, cleaner approvals, and a workflow every member can follow without paper-heavy bookkeeping.",
      features: ["Transparent records", "Fast member onboarding", "Cleaner payouts"],
      appStoreTop: "Download on the",
      appStoreBottom: "App Store",
      playTop: "Available on",
      playBottom: "Google Play",
    },
    how: {
      badge: "How It Works",
      headingA: "One clear flow for every",
      headingB: "savings group",
      steps: [
        {
          number: "01",
          title: "Create your group",
          description:
            "Set up your savings group, invite members, and assign roles — admins, treasurers, and members — in minutes.",
          highlight: "Fast onboarding",
        },
        {
          number: "02",
          title: "Set the rules",
          description:
            "Define contribution schedules, savings targets, payout rhythm, and loan rules your group will follow.",
          highlight: "Flexible cycles",
        },
        {
          number: "03",
          title: "Collect contributions",
          description:
            "Record every payment in a shared ledger so members can track balances, missed dues, and progress live.",
          highlight: "Transparent ledger",
        },
        {
          number: "04",
          title: "Monitor growth",
          description:
            "Use dashboards and alerts to see group health, upcoming obligations, and savings momentum at a glance.",
          highlight: "Live insights",
        },
        {
          number: "05",
          title: "Disburse with confidence",
          description:
            "Approve payouts with clear records so every member understands what was saved, borrowed, and shared.",
          highlight: "Clear payouts",
        },
      ],
    },
    footer: {
      ctaBadge: "Ready to launch",
      ctaTitle: "Bring your next savings cycle into one shared, visible workflow.",
      ctaSubtitle:
        "E-Kimina gives admins, treasurers, and members a single place to manage contributions, payouts, and group trust.",
      startToday: "Start today",
      startTitle: "Create your first group in minutes.",
      contactSales: "Contact Sales",
      explore: "Explore",
      product: "Product",
      company: "Company",
      contact: "Contact",
      savingsGroups: "Savings groups",
      loanTracking: "Loan tracking",
      memberActivity: "Member activity",
      about: "About",
      support: "Support",
      privacy: "Privacy",
      terms: "Terms",
      security: "Security",
      tagline:
        "A modern savings and loans platform for community groups that need clearer records and less friction.",
    },
  },
  rw: {
    nav: {
      features: "Ibiranga",
      how: "Uko bikora",
      groups: "Amatsinda",
      pricing: "Igiciro",
      getStarted: "Tangira",
    },
    hero: {
      titleA: "Bizigamire hamwe.",
      titleB: "Muzamukane mu mucyo.",
      subtitle:
        "Tegura kwizigamira mu itsinda ukoresheje inyandiko zisobanutse, kwemeza byoroshye, n’imikorere buri munyamuryango yumva neza—nta mpapuro nyinshi.",
      features: ["Inyandiko zisobanutse", "Kwemeza abanyamuryango vuba", "Kwishyura byoroshye"],
      appStoreTop: "Kuramo kuri",
      appStoreBottom: "App Store",
      playTop: "Bibonetse kuri",
      playBottom: "Google Play",
    },
    how: {
      badge: "Uko bikora",
      headingA: "Inzira imwe isobanutse kuri buri",
      headingB: "tsinda ryo kwizigama",
      steps: [
        {
          number: "01",
          title: "Shyiraho itsinda",
          description:
            "Tangira itsinda ryo kwizigama, tumira abanyamuryango, unagenera inshingano—abayobozi, umubitsi, n’abanyamuryango—mu minota mike.",
          highlight: "Kwiyandikisha vuba",
        },
        {
          number: "02",
          title: "Shiraho amabwiriza",
          description:
            "Emeza gahunda y’amatangazo, intego zo kwizigama, uko amafaranga asaranganywa, n’amabwiriza y’inguzanyo.",
          highlight: "Gahunda zoroshye",
        },
        {
          number: "03",
          title: "Kwakira amatangazo",
          description:
            "Andika buri kwishyura mu gitabo rusange, kugira ngo buri wese abone amafaranga ye, ibyatinze, n’iterambere mu gihe nyacyo.",
          highlight: "Igitabo kiboneka kuri bose",
        },
        {
          number: "04",
          title: "Kurikirana iterambere",
          description:
            "Koresha dashboards n’amatangazo kugira ngo ubone uko itsinda rihagaze, ibyegereje kwishyurwa, n’iterambere mu buryo bwihuse.",
          highlight: "Ibisobanuro by’ako kanya",
        },
        {
          number: "05",
          title: "Gutanga amafaranga mu bwisanzure",
          description:
            "Emeza itangwa ry’amafaranga ukoresheje inyandiko zisobanutse, bityo buri munyamuryango yumve neza ibyazigamwe, byatijwe, n’ibyasangiwe.",
          highlight: "Itangwa risobanutse",
        },
      ],
    },
    footer: {
      ctaBadge: "Witeguye gutangira",
      ctaTitle: "Zana icyiciro cyawe cyo kwizigama mu mikorere imwe iboneka kandi isobanutse.",
      ctaSubtitle:
        "E-Kimina ihuza abayobozi, umubitsi, n’abanyamuryango ahantu hamwe ho gucunga amatangazo, itangwa ry’amafaranga, n’icyizere mu itsinda.",
      startToday: "Tangira uyu munsi",
      startTitle: "Shyiraho itsinda ryawe rya mbere mu minota mike.",
      contactSales: "Vugana natwe",
      explore: "Reba",
      product: "Ibicuruzwa",
      company: "Ikigo",
      contact: "Twandikire",
      savingsGroups: "Amatsinda yo kwizigama",
      loanTracking: "Gukurikirana inguzanyo",
      memberActivity: "Ibikorwa by’abanyamuryango",
      about: "Ibyerekeye",
      support: "Ubufasha",
      privacy: "Ibanga",
      terms: "Amabwiriza",
      security: "Umutekano",
      tagline:
        "Urubuga rigezweho rwo kwizigama no gutanga inguzanyo ku matsinda ashaka inyandiko zisobanutse n’imikorere yoroshye.",
    },
  },
} satisfies Record<LangCode, unknown>;

export function landingCopy(lang: Language) {
  return dict[lang.code];
}


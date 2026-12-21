import type { Language } from "@/components/landing-page/landing-page-data";

type LangCode = Language["code"];

const dict = {
  en: {
    nav: {
      features: "Features",
      how: "How It Works",
      faq: "FAQs",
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
            "Invite members, assign roles, and set your contribution schedule, savings targets, and loan rules.",
          highlight: "Fast onboarding",
        },
        {
          number: "02",
          title: "Save and track together",
          description:
            "Record contributions in a shared ledger and track balances, missed dues, and savings progress in real time.",
          highlight: "Transparent ledger",
        },
        {
          number: "03",
          title: "Disburse with confidence",
          description:
            "Approve payouts with clear records so every member understands what was saved, borrowed, and shared.",
          highlight: "Clear payouts",
        },
      ],
    },
    faq: {
      badge: "A few helpful answers",
      heading: "Frequently asked questions",
      description: "Get to know E-Kimina, from your first group to keeping everyone's savings on track.",
      getStarted: "Create your account",
      items: [
        {
          id: "about",
          question: "What is E-Kimina?",
          answer: "E-Kimina helps community savings groups keep contributions, loans, and payouts in one place. Admins, treasurers, and members can follow shared records instead of relying on scattered paperwork.",
        },
        {
          id: "getting-started",
          question: "How do I get started?",
          answer: "Create an account and verify your email. You can then create a savings group or accept an invitation to an existing one. Set up your group's rules and invite members before starting your savings cycle.",
        },
        {
          id: "contributions",
          question: "How can I track my contributions?",
          answer: "Your dashboard brings together your contribution history, balances, and upcoming obligations. Your group's shared records help you follow what has been recorded and what is still due.",
        },
        {
          id: "roles",
          question: "Who manages the group's records?",
          answer: "Each group has assigned roles. Admins manage the group, treasurers handle financial records, and members follow their own activity. The actions available to you depend on your role.",
        },
        {
          id: "loans",
          question: "Can our group manage loans too?",
          answer: "Yes. Groups can manage loan applications, approvals, and repayment records. Your group's rules and approval process determine how loans are handled.",
        },
        {
          id: "devices",
          question: "Can I use E-Kimina on my phone?",
          answer: "Yes. You can open the website in your phone's browser to access your account and group activity. The interface also adapts to tablets and desktop screens.",
        },
      ],
    },
    cta: {
      heading: "Make your next move together.",
      description: "Bring your group's savings, contributions, and loans into one place.",
      button: "Get started",
    },
    footer: {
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
      faq: "Ibibazo",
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
            "Tumira abanyamuryango, ugene inshingano, ushyireho gahunda yo gutanga imisanzu, intego zo kwizigama n'amabwiriza y'inguzanyo.",
          highlight: "Kwiyandikisha vuba",
        },
        {
          number: "02",
          title: "Muzigame kandi mukurikirane hamwe",
          description:
            "Andika imisanzu mu gitabo rusange, ukurikirane amafaranga ahari, imisanzu yatinze n'iterambere ryo kwizigama mu gihe nyacyo.",
          highlight: "Igitabo kiboneka kuri bose",
        },
        {
          number: "03",
          title: "Gutanga amafaranga mu bwisanzure",
          description:
            "Emeza itangwa ry’amafaranga ukoresheje inyandiko zisobanutse, bityo buri munyamuryango yumve neza ibyazigamwe, byatijwe, n’ibyasangiwe.",
          highlight: "Itangwa risobanutse",
        },
      ],
    },
    faq: {
      badge: "Ibisubizo byagufasha",
      heading: "Ibibazo bikunze kubazwa",
      description: "Menya E-Kimina, kuva ku gushinga itsinda kugeza ku gukurikirana ubwizigame bwa buri wese.",
      getStarted: "Fungura konti yawe",
      items: [
        {
          id: "about",
          question: "E-Kimina ni iki?",
          answer: "E-Kimina ifasha amatsinda yo kwizigama gucunga imisanzu, inguzanyo n'amafaranga atangwa ahantu hamwe. Abayobozi, ababitsi n'abanyamuryango bakurikirana inyandiko rusange aho gukoresha impapuro zitatanye.",
        },
        {
          id: "getting-started",
          question: "Natangira nte?",
          answer: "Fungura konti hanyuma wemeze imeyili yawe. Ushobora gushinga itsinda ryo kwizigama cyangwa kwemera ubutumire bwo kujya mu risanzwe. Shyiraho amabwiriza y'itsinda kandi utumire abanyamuryango mbere yo gutangira icyiciro cyo kwizigama.",
        },
        {
          id: "contributions",
          question: "Nakurikirana nte imisanzu yanjye?",
          answer: "Ahabanza ha konti yawe hagaragaza amateka y'imisanzu, amafaranga ahari n'ibyo ugomba kwishyura. Inyandiko rusange z'itsinda zigufasha kumenya ibyanditswe n'ibisigaye kwishyurwa.",
        },
        {
          id: "roles",
          question: "Ni nde ucunga inyandiko z'itsinda?",
          answer: "Buri tsinda rigena inshingano. Abayobozi bacunga itsinda, ababitsi bakita ku nyandiko z'imari, naho abanyamuryango bagakurikirana ibikorwa byabo. Ibyo wemerewe gukora biterwa n'inshingano ufite.",
        },
        {
          id: "loans",
          question: "Itsinda ryacu rishobora no gucunga inguzanyo?",
          answer: "Yego. Amatsinda ashobora gucunga ubusabe bw'inguzanyo, ibyemezo n'inyandiko zo kwishyura. Amabwiriza y'itsinda n'uburyo ryemeza ubusabe ni byo bigena uko inguzanyo zicungwa.",
        },
        {
          id: "devices",
          question: "Nakoresha E-Kimina kuri telefoni?",
          answer: "Yego. Ushobora gufungura urubuga muri mushakisha ya telefoni yawe kugira ngo ugere kuri konti n'ibikorwa by'itsinda. Urubuga runahuza n'ibinini na mudasobwa.",
        },
      ],
    },
    cta: {
      heading: "Mutere intambwe ikurikira hamwe.",
      description: "Huzanya ubwizigame, imisanzu n'inguzanyo by'itsinda ryanyu ahantu hamwe.",
      button: "Tangira",
    },
    footer: {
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


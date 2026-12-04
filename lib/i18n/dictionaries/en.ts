import type { PluralForms } from "../format";

type Item = { title: string; body: string };

export type Dictionary = {
  site: { name: string; tagline: string };
  nav: {
    features: string;
    pricing: string;
    customers: string;
    security: string;
    about: string;
    careers: string;
    contact: string;
    login: string;
    getStarted: string;
    openMenu: string;
    language: string;
    skipToContent: string;
  };
  footer: {
    product: string;
    company: string;
    legal: string;
    copyright: string;
    privacy: string;
    terms: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
    trustedBy: PluralForms;
    stats: { value: string; label: string }[];
    featuresTitle: string;
    featuresSubtitle: string;
    features: Item[];
    stepsTitle: string;
    steps: Item[];
    testimonial: { quote: string; name: string; role: string };
    ctaTitle: string;
    ctaBody: string;
  };
  features: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    sections: { title: string; body: string; bullets: string[] }[];
    ctaTitle: string;
    ctaBody: string;
  };
  pricing: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    perUserMonth: string;
    free: string;
    mostPopular: string;
    billingNote: string;
    plans: {
      id: "starter" | "team" | "business";
      name: string;
      description: string;
      features: string[];
      cta: string;
    }[];
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  customers: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    teamsCount: PluralForms;
    resultLabel: string;
    stories: {
      company: string;
      industry: string;
      quote: string;
      person: string;
      result: string;
      resultText: string;
    }[];
  };
  security: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    items: Item[];
    lastReview: string;
    nextAudit: string;
    reportCta: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    missionTitle: string;
    mission: string;
    valuesTitle: string;
    values: Item[];
    timelineTitle: string;
    timeline: { year: string; title: string; body: string }[];
  };
  careers: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    perksTitle: string;
    perks: Item[];
    rolesTitle: string;
    roles: { title: string; location: string; type: string }[];
    apply: string;
    noRole: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    channels: { title: string; body: string; value: string; href: string }[];
    officeTitle: string;
    office: string;
    hours: string;
  };
  notFound: { title: string; body: string; cta: string };
};

export const en: Dictionary = {
  site: {
    name: "ACME Signal",
    tagline: "The CRM that keeps every relationship in view.",
  },
  nav: {
    features: "Features",
    pricing: "Pricing",
    customers: "Customers",
    security: "Security",
    about: "About",
    careers: "Careers",
    contact: "Contact",
    login: "Log in",
    getStarted: "Get started",
    openMenu: "Open menu",
    language: "Language",
    skipToContent: "Skip to content",
  },
  footer: {
    product: "Product",
    company: "Company",
    legal: "Legal",
    copyright: "© {year} ACME Signal. All rights reserved.",
    privacy: "Privacy policy",
    terms: "Terms of service",
  },
  home: {
    metaTitle: "ACME Signal — the CRM that keeps every relationship in view",
    metaDescription:
      "Manage contacts, organizations, deals and tasks in one fast, focused CRM. Send proposals for signature without leaving the deal.",
    eyebrow: "CRM for teams that sell on trust",
    title: "Every relationship, every deal, one clear picture.",
    subtitle:
      "ACME Signal brings your contacts, organizations, pipeline and tasks together, so your team always knows who to talk to next and why.",
    primaryCta: "Start for free",
    secondaryCta: "See how it works",
    note: "No credit card required. Set up in under ten minutes.",
    trustedBy: {
      one: "Trusted by {count} team",
      other: "Trusted by {count} teams worldwide",
    },
    stats: [
      { value: "38%", label: "faster deal cycles on average" },
      { value: "10 min", label: "typical setup time" },
      { value: "99.95%", label: "uptime over the last 12 months" },
    ],
    featuresTitle: "Everything your team needs, nothing it doesn't",
    featuresSubtitle:
      "A focused toolkit for managing relationships from first hello to signed deal.",
    features: [
      {
        title: "Contacts and organizations",
        body: "Keep people, companies and their history together, with tags, notes and a full activity timeline.",
      },
      {
        title: "Visual deal pipeline",
        body: "Drag deals between stages, see what is at risk and forecast revenue with confidence.",
      },
      {
        title: "Tasks that follow the deal",
        body: "Never lose a follow-up. Tasks link to the people and deals they belong to.",
      },
      {
        title: "Built-in email",
        body: "Write and send email from any record, and keep the whole conversation attached to it.",
      },
      {
        title: "Send for signature",
        body: "Turn a deal into a proposal and collect a legally binding signature in a few clicks.",
      },
      {
        title: "Reports you can trust",
        body: "Pipeline, activity and win-rate reports that update as your team works.",
      },
    ],
    stepsTitle: "Up and running in three steps",
    steps: [
      {
        title: "Import your data",
        body: "Bring in contacts and organizations from a spreadsheet or start fresh.",
      },
      {
        title: "Shape your pipeline",
        body: "Name your stages, invite your team and set up the lists you work from.",
      },
      {
        title: "Close with clarity",
        body: "Follow up on time, send proposals and watch the pipeline move.",
      },
    ],
    testimonial: {
      quote:
        "We replaced three tools with ACME Signal. Our reps finally trust the pipeline, and so do I.",
      name: "Maya Lindqvist",
      role: "Head of Sales, Northwind Freight",
    },
    ctaTitle: "Ready to see your pipeline clearly?",
    ctaBody: "Create a workspace in minutes and invite your team when you are ready.",
  },
  features: {
    metaTitle: "Features",
    metaDescription:
      "Contacts, organizations, pipeline, tasks, email, e-signatures and reports in one CRM.",
    title: "One workspace for the whole customer journey",
    subtitle:
      "From the first conversation to the signed contract, ACME Signal keeps your team in sync.",
    sections: [
      {
        title: "Contacts and organizations",
        body: "A single, searchable record for every person and company you work with.",
        bullets: [
          "Tags, custom lists and saved filters",
          "Notes and a complete activity timeline",
          "Import and export with spreadsheets",
        ],
      },
      {
        title: "Deal pipeline",
        body: "See the health of your pipeline at a glance and move deals forward with a drag.",
        bullets: [
          "Configurable stages and deal values",
          "Stage history for every deal",
          "Revenue forecasts by stage",
        ],
      },
      {
        title: "Tasks and reminders",
        body: "Turn every conversation into a next step, and make sure it gets done.",
        bullets: [
          "Due dates, assignees and priorities",
          "Linked to people, organizations and deals",
          "An inbox view for what is due today",
        ],
      },
      {
        title: "Email",
        body: "Write, send and track email from the record it belongs to.",
        bullets: [
          "Reusable templates",
          "Conversations attached to contacts",
          "Notifications when something needs a reply",
        ],
      },
      {
        title: "Send for signature",
        body: "Close deals faster with proposals that can be signed from any device.",
        bullets: [
          "Branded proposal pages",
          "Typed or drawn signatures",
          "A signed copy stored with the deal",
        ],
      },
      {
        title: "Reports",
        body: "Answer the questions your leadership asks, without exporting to a spreadsheet.",
        bullets: [
          "Pipeline and win-rate reports",
          "Activity by team member",
          "Custom reports you can save and share",
        ],
      },
    ],
    ctaTitle: "See it with your own data",
    ctaBody: "Start a free workspace and import your first contacts today.",
  },
  pricing: {
    metaTitle: "Pricing",
    metaDescription: "Simple per-user pricing. Start free and upgrade when your team grows.",
    title: "Simple pricing that grows with your team",
    subtitle: "Start free. Upgrade when you need more people, more history or more control.",
    perUserMonth: "per user / month",
    free: "Free",
    mostPopular: "Most popular",
    billingNote: "Prices exclude VAT. Billed monthly, cancel any time.",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "For individuals and very small teams getting organized.",
        features: [
          "Up to 3 users",
          "1,000 contacts",
          "One pipeline",
          "Community support",
        ],
        cta: "Start for free",
      },
      {
        id: "team",
        name: "Team",
        description: "For growing sales teams that need to work together.",
        features: [
          "Unlimited contacts",
          "Multiple pipelines",
          "Email and templates",
          "Send for signature",
          "Standard reports",
        ],
        cta: "Choose Team",
      },
      {
        id: "business",
        name: "Business",
        description: "For organizations that need control and insight.",
        features: [
          "Everything in Team",
          "Custom reports",
          "Roles and permissions",
          "Single sign-on",
          "Priority support",
        ],
        cta: "Choose Business",
      },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Can I try ACME Signal before paying?",
        a: "Yes. The Starter plan is free forever, and you can start a Team trial at any time without a credit card.",
      },
      {
        q: "How does billing work?",
        a: "You pay monthly for each active user. Add or remove people whenever you like and we will prorate the difference.",
      },
      {
        q: "Can I import my existing data?",
        a: "Absolutely. Upload a spreadsheet of contacts or organizations and map the columns in a few clicks.",
      },
      {
        q: "Do you offer discounts for non-profits?",
        a: "We do. Contact us and we will set you up with a discounted Team plan.",
      },
    ],
  },
  customers: {
    metaTitle: "Customers",
    metaDescription: "Hear how sales teams use ACME Signal to keep relationships and deals moving.",
    title: "Teams that sell on trust choose ACME Signal",
    subtitle: "A few of the ways our customers keep every relationship in view.",
    teamsCount: {
      one: "{count} team uses ACME Signal every day",
      other: "{count} teams use ACME Signal every day",
    },
    resultLabel: "Result",
    stories: [
      {
        company: "Northwind Freight",
        industry: "Logistics",
        quote:
          "Our reps used to keep deals in their heads and in spreadsheets. Now every handover is clean and every follow-up is on time.",
        person: "Maya Lindqvist, Head of Sales",
        result: "38%",
        resultText: "shorter sales cycle in the first six months",
      },
      {
        company: "Brightside Studio",
        industry: "Creative agency",
        quote:
          "Proposals used to take days to come back signed. With ACME Signal clients sign them the same afternoon.",
        person: "Tomasz Kowalski, Managing Partner",
        result: "3x",
        resultText: "faster from proposal to signed contract",
      },
      {
        company: "Fjord & Field",
        industry: "Food and beverage",
        quote:
          "It is the first CRM my whole team actually opens every morning. It stays out of the way and shows what matters.",
        person: "Elin Andersson, Operations Lead",
        result: "92%",
        resultText: "of follow-up tasks completed on time",
      },
    ],
  },
  security: {
    metaTitle: "Security",
    metaDescription: "How ACME Signal protects your customer data.",
    title: "Your customer data deserves serious protection",
    subtitle:
      "Security is built into how we design, build and operate ACME Signal.",
    items: [
      {
        title: "Encryption everywhere",
        body: "Data is encrypted in transit with TLS 1.3 and at rest with AES-256.",
      },
      {
        title: "Access you control",
        body: "Roles, permissions and single sign-on let you decide who sees what.",
      },
      {
        title: "Hosted in the EU",
        body: "Customer data is stored in European data centers with daily backups.",
      },
      {
        title: "Independent audits",
        body: "We are audited annually and run regular third-party penetration tests.",
      },
      {
        title: "Privacy by design",
        body: "We collect only what we need, and you can export or delete your data at any time.",
      },
      {
        title: "Reliable by default",
        body: "Redundant infrastructure and continuous monitoring keep your team working.",
      },
    ],
    lastReview: "Last reviewed on December 4, 2026",
    nextAudit: "Our next audit is scheduled for {date}.",
    reportCta: "Request our security report",
  },
  about: {
    metaTitle: "About us",
    metaDescription: "We build calm, focused software for teams that care about their customers.",
    title: "We build software for people who care about people",
    subtitle:
      "ACME Signal started with a simple frustration: customer tools that made work harder, not easier.",
    missionTitle: "Our mission",
    mission:
      "To give every team a clear, honest picture of their customer relationships, without the clutter, the busywork or the learning curve.",
    valuesTitle: "What we value",
    values: [
      {
        title: "Clarity over clutter",
        body: "Every screen should answer one question well. If a feature can't earn its place, it goes.",
      },
      {
        title: "Customers first",
        body: "We talk to customers every week, and their problems shape our roadmap.",
      },
      {
        title: "Sustainable pace",
        body: "Great products come from teams that are rested, curious and kind to each other.",
      },
    ],
    timelineTitle: "Our story",
    timeline: [
      {
        year: "2021",
        title: "The idea",
        body: "Three friends sketch a simpler CRM on a whiteboard in Stockholm.",
      },
      {
        year: "2022",
        title: "First customers",
        body: "ACME Signal launches in private beta with twelve sales teams.",
      },
      {
        year: "2024",
        title: "Send for signature",
        body: "Proposals and e-signatures arrive, closing the loop from lead to contract.",
      },
      {
        year: "2026",
        title: "Growing across Europe",
        body: "Teams in more than thirty countries now use ACME Signal every day.",
      },
    ],
  },
  careers: {
    metaTitle: "Careers",
    metaDescription: "Join a small, friendly team building the CRM people actually enjoy using.",
    title: "Help us build the CRM people enjoy using",
    subtitle: "We are a small, remote-friendly team with big ambitions and a calm way of working.",
    perksTitle: "Why you'll like it here",
    perks: [
      {
        title: "Flexible and remote-friendly",
        body: "Work from home, from our Stockholm office or from a café. Your calendar is yours.",
      },
      {
        title: "Learning budget",
        body: "Every teammate gets a yearly budget for books, courses and conferences.",
      },
      {
        title: "Generous time off",
        body: "Five weeks of vacation, plus time to recharge after big launches.",
      },
      {
        title: "Meaningful ownership",
        body: "Small teams, real responsibility and a direct line to the people using what you build.",
      },
    ],
    rolesTitle: "Open roles",
    roles: [
      { title: "Senior Full-Stack Engineer", location: "Remote (Europe)", type: "Full-time" },
      { title: "Product Designer", location: "Stockholm or remote", type: "Full-time" },
      { title: "Customer Success Manager", location: "Warsaw or remote", type: "Full-time" },
    ],
    apply: "Apply by email",
    noRole: "Don't see your role? Write to us anyway, we'd love to hear from you.",
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Talk to our sales, support or press teams.",
    title: "We'd love to hear from you",
    subtitle: "Pick the channel that fits, and a real person will get back to you.",
    channels: [
      {
        title: "Sales",
        body: "Questions about plans, pricing or a demo for your team.",
        value: "sales@acme-signal.example",
        href: "mailto:sales@acme-signal.example",
      },
      {
        title: "Support",
        body: "Help with your workspace, imports or anything that isn't working.",
        value: "support@acme-signal.example",
        href: "mailto:support@acme-signal.example",
      },
      {
        title: "Press",
        body: "Interview requests, brand assets and press enquiries.",
        value: "press@acme-signal.example",
        href: "mailto:press@acme-signal.example",
      },
      {
        title: "Security",
        body: "Report a vulnerability or request our security documentation.",
        value: "security@acme-signal.example",
        href: "mailto:security@acme-signal.example",
      },
    ],
    officeTitle: "Visit us",
    office: "ACME Signal AB, Drottninggatan 1, 111 51 Stockholm, Sweden",
    hours: "Monday to Friday, 9:00–17:00 CET",
  },
  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has moved.",
    cta: "Back to the home page",
  },
};

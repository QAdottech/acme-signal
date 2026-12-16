import type { Deal } from "@/types/deal";
import type { DealStage } from "@/types/organization";
import { seedDate } from "@/lib/demo-data";
import { isDemoBugEnabled } from "@/lib/demo-bugs";

const defaultDeals: Deal[] = [
  {
    id: "d1",
    title: "Enterprise License",
    organizationId: "3",
    value: 24000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-04-15"),
    owner: "Emma Wilson",
    probability: 20,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Scoping call with CTO next Tuesday",
    tags: ["Pre POC", "Enterprise"],
    contactIds: ["3", "7"],
    lastActivityDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "email",
  },
  {
    id: "d2",
    title: "Platform Integration",
    organizationId: "4",
    value: 120000,
    currency: "USD",
    stage: "Qualified",
    expectedCloseDate: seedDate("2026-05-01"),
    owner: "David Martinez",
    probability: 40,
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Technical architecture review with engineering team",
    tags: ["Technical Eval", "Enterprise"],
    contactIds: ["5", "9"],
    lastActivityDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "meeting",
  },
  {
    id: "d3",
    title: "Team Plan Upgrade",
    organizationId: "5",
    value: 36000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-04-30"),
    owner: "Sarah Johnson",
    probability: 15,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Send pricing comparison document",
    tags: ["Expansion"],
    contactIds: ["6"],
    lastActivityDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "email",
  },
  {
    id: "d4",
    title: "Contract Automation Suite",
    organizationId: "9",
    value: 85000,
    currency: "USD",
    stage: "Qualified",
    expectedCloseDate: seedDate("2026-05-15"),
    owner: "Sarah Johnson",
    probability: 45,
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Demo for legal operations team on Thursday",
    tags: ["POC", "Champion Identified"],
    contactIds: ["14"],
    lastActivityDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "call",
  },
  {
    id: "d5",
    title: "Startup Plan",
    organizationId: "10",
    value: 18000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-06-01"),
    owner: "Emma Wilson",
    probability: 25,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Follow up on trial activation",
    tags: ["Startup", "Pre POC"],
    contactIds: ["10"],
    lastActivityDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "email",
  },
  {
    id: "d6",
    title: "Analytics Platform License",
    organizationId: "11",
    value: 42000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-05-20"),
    owner: "Michael Chen",
    probability: 20,
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Schedule product walkthrough with VP Eng",
    tags: ["Pre POC", "Technical Eval"],
    contactIds: ["11"],
    lastActivityDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "note",
  },
  {
    id: "d7",
    title: "AI Research Partnership",
    organizationId: "12",
    value: 500000,
    currency: "USD",
    stage: "Proposal",
    expectedCloseDate: seedDate("2026-04-01"),
    owner: "David Martinez",
    probability: 60,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Finalize SOW and send for legal review",
    tags: ["Enterprise", "Champion Identified", "POC Complete"],
    contactIds: ["8", "12"],
    lastActivityDate: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "meeting",
  },
  {
    id: "d8",
    title: "E-commerce Integration",
    organizationId: "13",
    value: 55000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-06-15"),
    owner: "Sarah Johnson",
    probability: 15,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Intro call with head of engineering",
    tags: ["Pre POC"],
    contactIds: ["13"],
    lastActivityDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "email",
  },
  {
    id: "d9",
    title: "ML Platform License",
    organizationId: "16",
    value: 200000,
    currency: "USD",
    stage: "Qualified",
    expectedCloseDate: seedDate("2026-05-10"),
    owner: "David Martinez",
    probability: 35,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "POC environment setup and data migration plan",
    tags: ["POC", "Enterprise", "Technical Eval"],
    contactIds: ["16"],
    lastActivityDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "meeting",
  },
  {
    id: "d10",
    title: "Satellite Monitoring Add-on",
    organizationId: "18",
    value: 30000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-07-01"),
    owner: "Emma Wilson",
    probability: 10,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Send case study from similar deployment",
    tags: ["Startup"],
    contactIds: ["18"],
    lastActivityDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "email",
  },
  {
    id: "d11",
    title: "Biotech Research License",
    organizationId: "19",
    value: 45000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-06-20"),
    owner: "Michael Chen",
    probability: 15,
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Prepare compliance documentation for review",
    tags: ["Pre POC", "Technical Eval"],
    contactIds: ["15"],
    lastActivityDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "note",
  },
  {
    id: "d12",
    title: "Payment Platform Pilot",
    organizationId: "20",
    value: 15000,
    currency: "USD",
    stage: "New",
    expectedCloseDate: seedDate("2026-07-15"),
    owner: "David Martinez",
    probability: 5,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Initial discovery call scheduled for next Monday",
    tags: ["Startup", "Pre POC"],
    contactIds: ["4"],
    lastActivityDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "task",
  },
  {
    id: "d13",
    title: "Legal AI Integration",
    organizationId: "21",
    value: 60000,
    currency: "USD",
    stage: "Qualified",
    expectedCloseDate: seedDate("2026-05-25"),
    owner: "Sarah Johnson",
    probability: 40,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Security questionnaire and SOC 2 review",
    tags: ["POC", "Champion Identified"],
    contactIds: ["14", "2"],
    lastActivityDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "call",
  },
  {
    id: "d14",
    title: "Developer Tools Bundle",
    organizationId: "23",
    value: 150000,
    currency: "USD",
    stage: "Negotiation",
    expectedCloseDate: seedDate("2026-03-15"),
    owner: "Emma Wilson",
    probability: 75,
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Final contract redlines from their legal team",
    tags: ["Enterprise", "POC Complete", "Champion Identified"],
    contactIds: ["12", "8"],
    lastActivityDate: new Date(Date.now() - 0.25 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "meeting",
  },
  {
    id: "d15",
    title: "Search Infrastructure Deal",
    organizationId: "24",
    value: 250000,
    currency: "USD",
    stage: "Proposal",
    expectedCloseDate: seedDate("2026-04-20"),
    owner: "David Martinez",
    probability: 55,
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Present revised pricing to procurement",
    tags: ["Enterprise", "POC Complete"],
    contactIds: ["11", "1"],
    lastActivityDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "email",
  },
  {
    id: "d16",
    title: "Research Platform License",
    organizationId: "25",
    value: 35000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-06-10"),
    owner: "Sarah Johnson",
    probability: 20,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Share API documentation and sandbox access",
    tags: ["Pre POC", "Startup"],
    contactIds: ["13", "18"],
    lastActivityDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "email",
  },
  {
    id: "d17",
    title: "Vercel Edge Network Expansion",
    organizationId: "4",
    value: 75000,
    currency: "USD",
    stage: "Lead",
    expectedCloseDate: seedDate("2026-07-01"),
    owner: "Emma Wilson",
    probability: 15,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    nextStep: "Benchmark current vs proposed infrastructure costs",
    tags: ["Expansion", "Renewal"],
    contactIds: ["5", "9"],
    lastActivityDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    lastActivityType: "call",
  },
];

export function getDeals(): Deal[] {
  const stored = localStorage.getItem("deals");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return defaultDeals;
    }
  }
  localStorage.setItem("deals", JSON.stringify(defaultDeals));
  return defaultDeals;
}

export function getDeal(id: string): Deal | undefined {
  return getDeals().find((d) => d.id === id);
}

export function getDealsForOrganization(organizationId: string): Deal[] {
  return getDeals().filter((d) => d.organizationId === organizationId);
}

export function saveDeal(deal: Deal): Deal {
  const deals = getDeals();
  const index = deals.findIndex((d) => d.id === deal.id);
  if (index >= 0) {
    deals[index] = deal;
  } else {
    deals.push(deal);
  }
  localStorage.setItem("deals", JSON.stringify(deals));
  return deal;
}

export function addDeal(
  deal: Omit<Deal, "id" | "createdAt">
): Deal {
  const newDeal: Deal = {
    ...deal,
    id: "d" + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
  };
  const deals = getDeals();
  deals.push(newDeal);
  localStorage.setItem("deals", JSON.stringify(deals));
  return newDeal;
}

export function deleteDeal(dealId: string): void {
  const deals = getDeals().filter((d) => d.id !== dealId);
  localStorage.setItem("deals", JSON.stringify(deals));
}

export function saveDeals(deals: Deal[]): void {
  localStorage.setItem("deals", JSON.stringify(deals));
}

export function formatDealValue(value: number, currency: string = "USD"): string {
  // DEMO BUG: value-rounding
  if (value < 1000000 && value >= 10000 && isDemoBugEnabled("value-rounding")) {
    value = Math.floor(value / 10000) * 10000;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value}`;
}

/**
 * Display a raw deal value in an input with thousands separators: 75000 → "75,000".
 */
export function formatDealValueInput(value: number | string): string {
  const digits = String(value).replace(/[^\d]/g, "");
  if (!digits) return "";
  return Number(digits).toLocaleString("en-US");
}

/**
 * Parse what a user typed in a deal value field. Accepts plain numbers,
 * thousands separators and k/m shorthand: "75000", "75,000", "$75k", "1.2m".
 */
export function parseDealValue(input: string): number {
  const cleaned = input.trim().toLowerCase().replace(/[$\s]/g, "");
  if (!cleaned) return 0;
  if (/^\d+$/.test(cleaned)) return Number(cleaned);
  const suffix = cleaned.slice(-1);
  const multiplier = suffix === "k" ? 1_000 : suffix === "m" ? 1_000_000 : 1;
  const amount = parseFloat(cleaned.slice(0, -1).replace(/,/g, ""));
  if (Number.isNaN(amount)) return 0;
  return Math.max(0, Math.round(amount * multiplier));
}

export function getTotalPipelineValue(): number {
  const pipelineStages: DealStage[] = ["New", "Lead", "Qualified", "Proposal", "Negotiation"];
  return getDeals()
    .filter((d) => pipelineStages.includes(d.stage))
    .reduce((sum, d) => sum + d.value, 0);
}

export function getWeightedPipelineValue(): number {
  const pipelineStages: DealStage[] = ["New", "Lead", "Qualified", "Proposal", "Negotiation"];
  return getDeals()
    .filter((d) => pipelineStages.includes(d.stage))
    .reduce((sum, d) => sum + d.value * (d.probability / 100), 0);
}

export const STAGE_PROBABILITIES: Record<string, number> = {
  New: 5,
  Lead: 15,
  Qualified: 30,
  Proposal: 50,
  Negotiation: 75,
  Customer: 100,
  "Closed Lost": 0,
};

/**
 * Move a deal to a stage. Probability follows the stage's default, the same
 * rule the pipeline board applies when a card is dragged.
 */
export function withStage(deal: Deal, stage: DealStage): Deal {
  return {
    ...deal,
    stage,
    probability: isDemoBugEnabled("stale-probability") // DEMO BUG: stale-probability
      ? deal.probability
      : STAGE_PROBABILITIES[stage] ?? deal.probability,
  };
}

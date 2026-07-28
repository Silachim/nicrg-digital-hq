import type { GovernanceDashboardProps } from "@/components/governance/types";

export const dashboard: GovernanceDashboardProps = {
  badge: "Governance Dashboard",

  title: "Executive Governance Dashboard",

  description:
    "High-level governance performance indicators for institutional oversight.",

  metrics: [
    {
      value: 6,
      title: "Governance Principles",
      category: "Framework",
      status: "Implemented",
    },

    {
      value: 12,
      title: "Standing Committees",
      category: "Governance",
      status: "Active",
    },

    {
      value: 95,
      title: "Policy Compliance",
      category: "Compliance",
      status: "Excellent",
    },
  ],

  indicators: [
    {
      title: "Transparency",
      value: 96,
      status: "Excellent",
      color: "emerald",
    },

    {
      title: "Accountability",
      value: 94,
      status: "Strong",
      color: "green",
    },

    {
      title: "Institutional Risk",
      value: 12,
      status: "Low",
      color: "amber",
    },
  ],

  outlook: {
    phase: "2026–2030",
    priority: "Institutional Growth",
    milestone: "National Expansion",
    vision: "Africa's leading interdisciplinary research community.",
  },

  footer: {
    lastUpdated: "July 2026",
    reportingCycle: "Annual",
    framework: "NICRG Governance Framework",
    version: "1.0",
  },
};
import type { GovernanceFrameworkProps } from "@/components/governance/types";

export const framework: GovernanceFrameworkProps = {
  badge: "Governance Framework",

  title: "Institutional Governance Framework",

  description:
    "NICRG's governance framework establishes the institutional standards, policies, and operating principles that guide responsible leadership, decision-making, and organizational accountability.",

  policies: [
    {
      title: "Strategic Governance",
      category: "Governance",
      description:
        "Defines institutional leadership, strategic oversight, accountability, and organizational direction.",
      version: "1.0",
    },

    {
      title: "Research Governance",
      category: "Research",
      description:
        "Ensures responsible research conduct, quality assurance, ethical compliance, and scientific integrity.",
      version: "1.0",
    },

    {
      title: "Financial Stewardship",
      category: "Finance",
      description:
        "Establishes transparent budgeting, financial accountability, procurement, and resource management.",
      version: "1.0",
    },

    {
      title: "Risk Management",
      category: "Governance",
      description:
        "Provides mechanisms for identifying, evaluating, and mitigating institutional risks.",
      version: "1.0",
    },

    {
      title: "Institutional Partnerships",
      category: "Partnerships",
      description:
        "Guides collaboration with universities, governments, NGOs, development partners, and industry.",
      version: "1.0",
    },

    {
      title: "Monitoring & Evaluation",
      category: "Performance",
      description:
        "Measures institutional performance using evidence-based indicators and continuous institutional improvement.",
      version: "1.0",
    },
  ],
};
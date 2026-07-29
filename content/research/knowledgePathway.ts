/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: knowledgePathway.ts
 * Version: 2.0.0
 *
 * Purpose:
 * Defines NICRG's Knowledge-to-Policy Pathway,
 * illustrating how research progresses from
 * critical inquiry to measurable societal impact.
 * --------------------------------------------------------
 */

export type KnowledgePathwayStep = {
  number: string;
  title: string;
  icon:
    | "search"
    | "microscope"
    | "file"
    | "landmark"
    | "target";
  description: string;
};

export const knowledgePathway: {
  badge: string;
  title: string;
  description: string;
  steps: KnowledgePathwayStep[];
} = {
  badge: "Knowledge-to-Policy Pathway",

  title: "From Critical Inquiry to National Impact",

  description:
    "Every NICRG research initiative follows a structured pathway that transforms rigorous interdisciplinary research into practical policy recommendations, institutional partnerships, and measurable societal outcomes.",

  steps: [
    {
      number: "01",

      title: "Critical Inquiry",

      icon: "search",

      description:
        "Identify significant societal challenges through critical inquiry, stakeholder engagement, literature synthesis, and contextual analysis.",
    },

    {
      number: "02",

      title: "Evidence Generation",

      icon: "microscope",

      description:
        "Conduct rigorous interdisciplinary research using qualitative, quantitative, and mixed-method approaches to generate credible evidence.",
    },

    {
      number: "03",

      title: "Knowledge Translation",

      icon: "file",

      description:
        "Transform research findings into policy briefs, technical reports, implementation frameworks, datasets, and practical recommendations for decision-makers.",
    },

    {
      number: "04",

      title: "Strategic Partnerships",

      icon: "landmark",

      description:
        "Collaborate with governments, universities, industries, development agencies, civil society organizations, and local communities to maximize research adoption and implementation.",
    },

    {
      number: "05",

      title: "National Impact",

      icon: "target",

      description:
        "Support evidence-informed decision-making that strengthens institutions, influences policy, improves public services, and advances sustainable national development.",
    },
  ],
};
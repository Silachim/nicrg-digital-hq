/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: publications.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Defines NICRG's knowledge dissemination
 * ecosystem and scholarly publication portfolio.
 * --------------------------------------------------------
 */

export const publications = {
  badge: "Knowledge Hub",

  title: "Transforming Research into Accessible Knowledge",

  description:
    "NICRG disseminates research through peer-reviewed publications, policy briefs, technical reports, books, conference proceedings, datasets, and multimedia knowledge products that strengthen evidence-informed decision making.",

  categories: [
    {
      title: "Peer-Reviewed Journal Articles",

      description:
        "Original interdisciplinary research published in reputable national and international scholarly journals.",

      icon: "journal",
    },

    {
      title: "Policy Briefs",

      description:
        "Concise evidence summaries designed for policymakers, government institutions, and development partners.",

      icon: "policy",
    },

    {
      title: "Technical Reports",

      description:
        "Comprehensive research reports, evaluation studies, monitoring reports, and institutional assessments.",

      icon: "report",
    },

    {
      title: "Books & Monographs",

      description:
        "Scholarly books, edited volumes, institutional publications, and research monographs advancing interdisciplinary knowledge.",

      icon: "book",
    },

    {
      title: "Conference Proceedings",

      description:
        "Research papers presented at NICRG conferences, seminars, symposia, and international academic events.",

      icon: "conference",
    },

    {
      title: "Open Data & Research Resources",

      description:
        "Datasets, research instruments, protocols, learning resources, software, and open-access research tools supporting transparency and reproducibility.",

      icon: "database",
    },
  ],
} as const;
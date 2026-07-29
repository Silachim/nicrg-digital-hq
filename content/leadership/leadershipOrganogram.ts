/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: leadershipOrganogram.ts
 * --------------------------------------------------------
 */

export const leadershipOrganogram = {
  badge: "Institutional Organogram",

  title: "NICRG Leadership Organogram",

  description:
    "The institutional organogram illustrates the reporting relationships, governance hierarchy, and coordination framework that guide NICRG's leadership and research ecosystem.",

  hierarchy: [
    {
      title: "General Assembly",

      reportsTo: null,
    },

    {
      title: "Board of Trustees",

      reportsTo: "General Assembly",
    },

    {
      title: "Executive Committee",

      reportsTo: "Board of Trustees",
    },

    {
      title: "President / Coordinator",

      reportsTo: "Executive Committee",
    },

    {
      title: "Research Directors",

      reportsTo: "President / Coordinator",
    },

    {
      title: "Institutional Officers",

      reportsTo: "President / Coordinator",
    },

    {
      title: "Research Advisory Council",

      reportsTo: "Board of Trustees",
    },
  ],
} as const;
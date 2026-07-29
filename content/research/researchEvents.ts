/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: researchEvents.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Institutional calendar for research-related
 * events.
 * --------------------------------------------------------
 */

export const researchEvents = {
  badge: "Research Events",

  title: "Events That Advance Research Excellence",

  description:
    "NICRG organizes conferences, seminars, workshops, webinars, policy dialogues, and research training programmes that strengthen interdisciplinary scholarship and knowledge exchange.",

  eventTypes: [
    {
      title: "Annual Conference",

      description:
        "Flagship interdisciplinary research conference.",
    },

    {
      title: "Research Seminar",

      description:
        "Monthly presentation of ongoing research.",
    },

    {
      title: "Policy Dialogue",

      description:
        "Evidence-informed discussions with policymakers.",
    },

    {
      title: "Research Workshop",

      description:
        "Capacity building for researchers and practitioners.",
    },

    {
      title: "Grant Writing Clinic",

      description:
        "Training on proposal development and research funding.",
    },

    {
      title: "Research Colloquium",

      description:
        "Student and early-career researcher presentations.",
    },
  ],

  upcomingEvents: [],

  pastEvents: [],
} as const;
/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: callToAction.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Research collaboration call-to-action.
 * --------------------------------------------------------
 */

export const cta = {
  badge: "Collaborate With NICRG",

  title:
    "Partner With Us to Advance Research That Shapes Nigeria's Future",

  description:
    "NICRG welcomes collaborations with universities, government agencies, development partners, industries, civil society organizations, funding institutions, and independent researchers committed to generating evidence that informs policy, strengthens institutions, and improves lives.",

  primaryButton: {
    label: "Become a Research Partner",

    href: "/partnerships",
  },

  secondaryButton: {
    label: "Contact the Research Office",

    href: "/contact",
  },

  highlights: [
    "Interdisciplinary Research",

    "Evidence-Based Policy",

    "Strategic Partnerships",

    "Research Capacity Building",

    "Knowledge Translation",

    "National Development",
  ],
} as const;
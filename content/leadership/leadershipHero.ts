/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: hero.ts
 * Version: 2.0.0
 *
 * Purpose:
 * Hero content for the NICRG Leadership page.
 * --------------------------------------------------------
 */

import type { LeadershipHeroProps } from "@/components/leadership/types";

export const leadershipHero: LeadershipHeroProps = {
  badge: "NICRG Leadership",

  title:
    "Leadership Committed to Research Excellence, Institutional Integrity, and National Development",

  description:
    "NICRG is led by a diverse team of scholars, professionals, and institutional leaders dedicated to advancing interdisciplinary research, strengthening governance, fostering innovation, and translating evidence into sustainable solutions for Nigeria and the global community. Through visionary leadership, collaborative decision-making, and accountable stewardship, we empower researchers, cultivate strategic partnerships, and build an institution that delivers lasting societal impact.",

  primaryButton: {
    label: "Meet the Leadership Team",
    href: "#executive-team",
  },

  secondaryButton: {
    label: "Explore Our Leadership Philosophy",
    href: "#leadership-philosophy",
  },
};
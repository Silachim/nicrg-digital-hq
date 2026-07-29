/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: leadershipCallToServe.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Content source for the Leadership
 * Call to Serve section.
 * --------------------------------------------------------
 */

import type { LeadershipCallToServeProps } from "@/components/leadership/types";

export const leadershipCallToServe: LeadershipCallToServeProps = {
  badge: "Serve with NICRG",

  title: "Help Shape the Future of Interdisciplinary Research",

  description:
    "NICRG welcomes distinguished scholars, researchers, professionals, policymakers, development practitioners, and institutional leaders who share our commitment to advancing evidence-informed research, innovation, and sustainable national development.",

  primaryButton: {
    label: "Express Interest",
    href: "/contact",
  },

  secondaryButton: {
    label: "View Membership",
    href: "/membership",
  },
};
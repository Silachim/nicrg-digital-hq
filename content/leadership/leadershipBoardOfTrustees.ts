/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: leadershipBoardOfTrustees.ts
 * Version: 3.0.0
 *
 * Purpose:
 * Defines the membership of the NICRG Board
 * of Trustees by selecting members from the
 * master leadership directory.
 * --------------------------------------------------------
 */

import type { LeadershipBoardOfTrusteesProps } from "@/components/leadership/types";

import { leadershipMembers } from "./leadershipMembers";

export const leadershipBoardOfTrustees: LeadershipBoardOfTrusteesProps = {
  badge: "Board of Trustees",

  title: "Board of Trustees",

  description:
    "The Board of Trustees serves as NICRG's highest governing authority, providing strategic oversight, fiduciary responsibility, institutional accountability, and long-term stewardship.",

  introduction:
    "The Board of Trustees safeguards NICRG's vision, mission, values, and constitutional mandate. The Board provides strategic direction, approves institutional policies, ensures financial accountability, oversees organizational performance, and protects the independence, credibility, and long-term sustainability of the organization.",

  highlights: [
    "Strategic Governance",
    "Institutional Stewardship",
    "Financial Accountability",
    "Policy Oversight",
    "Ethical Leadership",
    "Long-term Sustainability",
  ],

  members: leadershipMembers
    .filter((member) =>
      [
        "president",
        "vice-coordinator",
        "secretary",
      ].includes(member.id)
    )
    .sort((a, b) => a.order - b.order),
};
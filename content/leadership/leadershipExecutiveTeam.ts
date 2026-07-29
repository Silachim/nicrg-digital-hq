/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: leadershipExecutiveTeam.ts
 * Version: 2.0.0
 *
 * Purpose:
 * Defines the Executive Leadership Team of
 * NICRG by selecting members from the master
 * leadership directory.
 * --------------------------------------------------------
 */

import type { LeadershipExecutiveTeamProps } from "@/components/leadership/types";

import { leadershipMembers } from "./leadershipMembers";

export const leadershipExecutiveTeam: LeadershipExecutiveTeamProps = {
  badge: "Executive Leadership",

  title: "Meet the Executive Leadership Team",

  description:
    "NICRG's Executive Leadership Team provides strategic direction, institutional management, operational oversight, and research leadership across the organization's programmes, partnerships, publications, governance, and interdisciplinary research ecosystem.",

  members: leadershipMembers
    .filter((member) =>
      [
        "president",
        "vice-coordinator",
        "secretary",
        "cluster-a",
        "cluster-b",
        "cluster-c",
        "cluster-d",
        "cluster-e",
        "publications",
        "conference",
        "communications",
        "community",
        "finance",
      ].includes(member.id)
    )
    .sort((a, b) => a.order - b.order),
};
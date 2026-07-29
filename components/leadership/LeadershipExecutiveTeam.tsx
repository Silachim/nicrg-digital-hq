/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipExecutiveTeam
 * Version: 2.0.0
 *
 * Purpose:
 * Displays the Executive Leadership Team,
 * Research Directors, and Institutional Officers
 * using the shared LeadershipProfileCard component.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import LeadershipProfileCard from "./LeadershipProfileCard";

import type { LeadershipExecutiveTeamProps } from "./types";

export default function LeadershipExecutiveTeam({
  badge,
  title,
  description,
  members,
}: LeadershipExecutiveTeamProps) {
  return (
    <Section
      id="executive-team"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-10 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          NICRG's Executive Leadership Team provides strategic direction,
          academic leadership, operational oversight, and institutional
          coordination to advance interdisciplinary research, innovation,
          and sustainable national development. Together, the executive
          officers ensure that every programme, partnership, publication,
          and initiative reflects the organization's commitment to
          excellence, accountability, collaboration, and public impact.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member) => (
          <LeadershipProfileCard
            key={member.id}
            member={member}
          />
        ))}
      </div>
    </Section>
  );
}